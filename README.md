# Kerlapse.v1
# Web Dashboard Test v1.1

## Status: Ready for UI Testing

This is a frontend testing environment designed to execute complex JavaScript logic and monitor memory states.

### What developers need to do:
1. Test UI: Open index.html in the browser.
2. Bind ARW: In js/addrof.js, the functions arb_read64 and arb_write64 must be bound to the real memory access code.
3. Adjust Leaks: The placeholders in leakKernelBase() and leakUserRip() must point to the real leaks.
4. Build Trigger: In kerlapse1422.js, the buildRopChain() must be written into memory and triggered.
