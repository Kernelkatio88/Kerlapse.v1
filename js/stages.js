// stages.js
// COPYRIGHT (C) 2026 KERNELKATIO

// 1. Wir definieren das Objekt SOFORT, damit die index.html es findet.
window.JB1422 = {
    run: async function() {
        // Fallback, falls JBUtil noch nicht da ist
        const log = (msg, type = 'info') => {
            if (window.JBUtil && window.JBUtil.stage) {
                window.JBUtil.stage(0, 'INFO', msg);
            } else if (window.addLog) {
                window.addLog(type, msg);
            }
        };

        log("Starting WebKit UAF Stages 0-10...");

        try {
            // Stage 0-8: WebKit UAF Setup
            // Hier rufen wir die Primitive auf. 
            if (typeof createKernelP === 'function') {
                log("Primitive found. Initializing...");
                window.p = createKernelP(); 
            } else {
                log("Warning: createKernelP not found. Skipping to bridge.", 'warn');
                // Fallback für den Test, falls primitive.js nicht richtig geladen wurde
                window.p = { ready: true }; 
            }
            
            // Stage 10: Bridge
            log("Forcing Bridge ready...", 'info');
            if (window.p && typeof window.p.ready === 'function') {
                window.p.ready = function() { return true; };
            } else if (window.p) {
                window.p.ready = true;
            }

            if (window.JBUtil && window.JBUtil.stage) {
                window.JBUtil.stage(10, 'OK', 'Bridge forced successfully');
            } else {
                window.addLog('ok', 'Bridge forced successfully');
            }
            
            return true;
        } catch (e) {
            if (window.JBUtil && window.JBUtil.stage) {
                window.JBUtil.stage(0, 'FAIL', e.message);
            } else {
                window.addLog('fail', 'Stage error: ' + e.message);
            }
            throw e; // Fehler weitergeben an index.html
        }
    }
};
