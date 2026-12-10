window.KerDebug = {
    hex: function(val) {
        if (typeof val === 'bigint') return '0x' + val.toString(16).padStart(16, '0');
        return '0x' + Number(val).toString(16);
    },
    inspectMemory: function(addr, length) {
        if(window.JBUtil) window.JBUtil.log(`[DEBUG] Inspecting memory at ${this.hex(addr)} (Length: ${length})`);
        let dump = [];
        for (let i = 0; i < length; i += 8) {
            let val = window.arb_read64 ? window.arb_read64(addr + BigInt(i)) : 0n;
            dump.push(`${this.hex(addr + BigInt(i))}: ${this.hex(val)}`);
        }
        return dump;
    },
    validateChain: function(chain) {
        if(window.JBUtil) window.JBUtil.log(`[DEBUG] Validating ROP-Chain (${chain.length} QWORDs)`);
        chain.forEach((val, i) => {
            if (val === undefined || val === null) {
                if(window.JBUtil) window.JBUtil.log(`[ERROR] Chain Index ${i} is null/undefined!`);
            }
        });
    },
    dumpState: function() {
        if(window.JBUtil) window.JBUtil.log("[DEBUG] --- STATE DUMP ---");
        if(window.JBUtil) window.JBUtil.log(`[DEBUG] Kernel Base: ${this.hex(window.leakKernelBase ? window.leakKernelBase() : 0n)}`);
    }
};
