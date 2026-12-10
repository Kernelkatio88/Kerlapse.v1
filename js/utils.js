window.KerUtils = {
    doubleToHex: function(x) {
        let f64 = new Float64Array(1);
        let u32 = new Uint32Array(f64.buffer);
        f64[0] = x;
        return '0x' + u32[1].toString(16).padStart(8, '0') + u32[0].toString(16).padStart(8, '0');
    },
    log: function(stage, msg, type = 'info') {
        if (window.addLog) window.addLog(type, `[${stage}] ${msg}`);
        else console.log(`[${stage}] ${msg}`);
    }
};
