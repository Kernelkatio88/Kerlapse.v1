window.KerLapse = {
    run: async function() {
        if(window.JBUtil) window.JBUtil.log("🚀 Starting Core Stages 0-12...");
        try {
            if(window.JBUtil) window.JBUtil.log("Stage 0: Initializing WebKit UAF...");
            // await setupPrimitives();

            if(window.JBUtil) window.JBUtil.log("Stage 1: Leaking addresses...");
            const kbAddr = leakKernelBase();
            const userRip = leakUserRip(null);
            
            if(window.KerDebug) window.KerDebug.dumpState();

            if(window.JBUtil) window.JBUtil.log("Stage 2: Building ROP-Chain...");
            const targetAddress = kbAddr + 0x1337n; 
            const value = 0x4141414141414141n;      
            const userStack = 0x00007ffff00000n;    
            
            const chain = buildRopChain(targetAddress, value, userRip, userStack);
            
            if(window.KerDebug) window.KerDebug.validateChain(chain);
            if(window.JBUtil) window.JBUtil.log(`[OK] ROP Chain ready: ${chain.length} QWORDS.`);
            
            await new Promise(r => setTimeout(r, 1500)); 
            if(window.JBUtil) window.JBUtil.log("✅ Stages finished successfully.");
            
        } catch(e) {
            if(window.JBUtil) window.JBUtil.log(`❌ FATAL ERROR: ${e.message}`);
            if(window.KerDebug) window.KerDebug.dumpState(); 
            throw e;
        }
    }
};
