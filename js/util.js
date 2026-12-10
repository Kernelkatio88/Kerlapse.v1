window.KerUtils = {
    I64: function(low, hi) {
        this.low = low >>> 0;
        this.hi = (hi === undefined ? 0 : hi) >>> 0;
    },
    makeI64: function(v) {
        if (typeof v === 'bigint') return new this.I64(Number(v & 0xffffffffn), Number((v >> 32n) & 0xffffffffn));
        return new this.I64(Number(v) % 4294967296, Math.floor(Number(v) / 4294967296));
    },
    doubleToHex: function(x) {
        let f64 = new Float64Array(1);
        let u32 = new Uint32Array(f64.buffer);
        f64[0] = x;
        let hi = u32[1].toString(16).padStart(8, '0');
        let lo = u32[0].toString(16).padStart(8, '0');
        return '0x' + hi + lo;
    },
    log: function(stage, msg, type = 'info') {
        if (window.addLog) window.addLog(type, `[${stage}] ${msg}`);
        else console.log(`[${stage}] ${msg}`);
    }
};
