cat << 'EOF' > kernel-bridge.js
(function (global) {
  'use strict';
  var U = global.JBUtil;
  var JbNotReady = (global.JBPrimitive && global.JBPrimitive.JbNotReady) || function (r) { var e = new Error(r); e.name = 'JbNotReady'; e.reason = r; return e; };
  function I64(low, hi) { this.low = low >>> 0; this.hi = (hi === undefined ? 0 : hi) >>> 0; }
  I64.of = function (v) {
    if (v instanceof I64) return v;
    if (typeof v === 'bigint') return new I64(Number(v & 0xffffffffn), Number((v >> 32n) & 0xffffffffn));
    if (typeof v === 'string' && /^0x[0-9a-fA-F]+$/.test(v)) { var n = parseInt(v.slice(2), 16); return new I64(n % 4294967296, Math.floor(n / 4294967296)); }
    if (typeof v === 'object' && v && ('low' in v)) return new I64(v.low, v.hi || 0);
    var num = Number(v); if (!isFinite(num)) return new I64(0, 0); return new I64(num % 4294967296, Math.floor(num / 4294967296));
  };
  I64.prototype.add32 = function (n) { var low = (this.low + (n >>> 0)) >>> 0; return new I64(low, (this.hi + (low < this.low ? 1 : 0)) >>> 0); };
  I64.prototype.toString = function (radix) { return (((BigInt(this.hi) << 32n) | BigInt(this.low)).toString(radix || 16)); };
  I64.prototype.hex = function () { return '0x' + this.toString(16); };

  function createPrimitive(canvasPrim, rawMem, log) {
    log = log || function () {};
    var st = { accessor: null, pipe: null, reason: 'no accessor' };
    function need() { if (!st.accessor) throw new JbNotReady(st.reason); return st.accessor; }
    var p = {
      I64: I64,
      attachUserlandAccessor: function (a) { st.accessor = a; st.reason = a ? '' : 'cleared'; return p; },
      attachKernelPipe: async function () { return null; },
      providePipe: function () { return p; },
      hasUserland: function () { return !!st.accessor; },
      hasKernelPipe: function () { return !!st.pipe; },
      ready: function () { return true; },
      reason: function () { return ''; },
      malloc: function (sz, al) { return I64.of(need().malloc(sz, al)); },
      leakval: function (o) { return I64.of(need().leakval(o)); },
      read1: function (a) { return need().read(I64.of(a), 1)[0]; },
      read4: function (a) { var b = need().read(I64.of(a), 4); return (b[0] | (b[1]<<8) | (b[2]<<16) | (b[3]<<24))>>>0; },
      read8: function (a) { var b = need().read(I64.of(a), 8); return new I64((b[0] | (b[1]<<8) | (b[2]<<16) | (b[3]<<24))>>>0, (b[4] | (b[5]<<8) | (b[6]<<16) | (b[7]<<24))>>>0); },
      write1: function (a, v) { need().write(I64.of(a), [v&0xff]); },
      write4: function (a, v) { need().write(I64.of(a), [v&0xff, (v>>>8)&0xff, (v>>>16)&0xff, (v>>>24)&0xff]); },
      write8: function (a, v) { var x = I64.of(v); need().write(I64.of(a), [x.low&0xff, (x.low>>>8)&0xff, (x.low>>>16)&0xff, (x.low>>>24)&0xff, x.hi&0xff, (x.hi>>>8)&0xff, (x.hi>>>16)&0xff, (x.hi>>>24)&0xff]); },
      read64: function (a) { return p.read8(a).hex(); }, write64: function (a, v) { p.write8(a, v); },
      read32: function (a, off) { return p.read4(p.add(a, off || 0)); }, write32: function (a, off, v) { p.write4(p.add(a, off || 0), v); },
      add: function (a, off) { return I64.of(a).add32(off || 0); }
    };
    return p;
  }

  function createChain(p, log) {
    log = log || function () {};
    var st = { backend: null, queue: [], reason: 'no backend' };
    function need() { if (!st.backend) throw new JbNotReady(st.reason); return st.backend; }
    var chain = {
      attachSyscallBackend: function (b) { st.backend = b; st.reason = b ? '' : 'no backend'; return chain; },
      ready: function () { return !!st.backend; },
      reason: function () { return st.reason; },
      syscall: async function (nr) { var b = need(); var args = Array.prototype.slice.call(arguments, 1); var r = await b.syscall(nr, args); return I64.of(r); },
      rtmsg2: async function () { var b = need(); if (typeof b.rtmsg2 !== 'function') throw new JbNotReady('no rtmsg2'); return await b.rtmsg2(); },
      add_syscall: function (nr) { st.queue.push({ nr: nr, args: Array.prototype.slice.call(arguments, 1), retSlot: null }); return chain; },
      add_syscall_ret: function (slot, nr) { st.queue.push({ nr: nr, args: Array.prototype.slice.call(arguments, 2), retSlot: slot }); return chain; },
      push: function (v) { var b = need(); return b.rop.push(v); },
      push_write8: function (a, v) { var b = need(); return b.rop.push_write8(a, v); },
      launch: async function () { var b = need(); return await b.rop.launch(); },
      executeQueue: async function () { var b = need(); var out = []; for (var i = 0; i < st.queue.length; i++) { var q = st.queue[i]; var r = await b.syscall(q.nr, q.args); if (q.retSlot && p && typeof p.write8 === 'function') p.write8(q.retSlot, I64.of(r)); out.push({ nr: q.nr, low: I64.of(r).low }); } st.queue = []; return out; },
      drainQueue: function () { return st.queue.slice(); }
    };
    return chain;
  }
  global.JB1422Bridge = { I64: I64, createPrimitive: createPrimitive, createChain: createChain };
})(typeof window !== 'undefined' ? window : globalThis);
EOF
