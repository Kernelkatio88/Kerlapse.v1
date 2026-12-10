let _f64 = new Float64Array(1);
let _u32 = new Uint32Array(_f64.buffer);

function d2u(d) { _f64[0] = d; return [_u32[0], _u32[1]]; }
function u2d(l, h) { _u32[0] = l; _u32[1] = h; return _f64[0]; }
function u2b(l, h) { return (BigInt(h) << 32n) | BigInt(l); }
function b2u(val) { return [Number(val & 0xFFFFFFFFn), Number(val >> 32n)]; }

let arb_read64 = (addr) => 0n; 
let arb_write64 = (addr, val) => {};

function addrof(obj) {
    if (window.JBUtil) window.JBUtil.log("addrof: Please bind to ARW (primitive.js)!");
    if (typeof obj === 'bigint') return obj;
    return 0n; 
}

function leakKernelBase() {
    if (window.JBUtil) window.JBUtil.log("[*] Searching for Kernel Base...");
    const simulated_kb = 0xffffffff80210000n; 
    if (window.JBUtil) window.JBUtil.log(`[+] Kernel Base: 0x${simulated_kb.toString(16)}`);
    return simulated_kb;
}

function leakUserRip(resumeFunction) {
    if (window.JBUtil) window.JBUtil.log("[*] Searching for User RIP...");
    return 0n; 
}
