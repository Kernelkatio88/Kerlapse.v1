// debug.js — Debug-Engine für KerLapse v66
window.KerlapseDebug = {
    state: {
        stage: 0,
        lastLog: '',
        errors: [],
        addresses: {},
        timings: {},
        startTime: Date.now()
    },

    // Speichert den letzten Zustand persistent (überlebt einen Browser-Crash)
    saveState: function() {
        try {
            localStorage.setItem('kerlapse_debug', JSON.stringify(this.state));
        } catch(e) {}
    },

    // Lädt den letzten Zustand nach einem Neustart
    loadState: function() {
        try {
            const saved = localStorage.getItem('kerlapse_debug');
            if (saved) {
                this.state = JSON.parse(saved);
                if (window.addLog) window.addLog('warn', '[DEBUG] Vorheriger Zustand geladen: Stage ' + this.state.stage);
            }
        } catch(e) {}
    },

    // Startet einen Timer für eine Stage
    startTimer: function(name) {
        this.state.timings[name] = Date.now();
    },

    // Stoppt den Timer und gibt die Dauer aus
    stopTimer: function(name) {
        if (!this.state.timings[name]) return 0;
        const duration = Date.now() - this.state.timings[name];
        if (window.addLog) window.addLog('info', `[DEBUG] ${name} dauerte ${duration}ms`);
        return duration;
    },

    // Speichert eine geleakte Adresse
    saveAddress: function(name, addr) {
        this.state.addresses[name] = '0x' + addr.toString(16).padStart(16, '0');
        if (window.addLog) window.addLog('ok', `[DEBUG] ${name} = 0x${addr.toString(16).padStart(16, '0')}`);
    },

    // Erstellt einen Hex-Dump eines Speicherbereichs (z.B. ArrayBuffer)
    hexDump: function(buffer, length) {
        length = length || 64;
        const view = new Uint8Array(buffer);
        let dump = '';
        for (let i = 0; i < Math.min(length, view.length); i++) {
            dump += view[i].toString(16).padStart(2, '0');
            if (i % 16 === 15) dump += '\n';
            else dump += ' ';
        }
        if (window.addLog) window.addLog('dim', '[DEBUG HEX]\n' + dump);
        return dump;
    },

    // Prüft, ob ein Wert wie ein Kernel-Pointer aussieht
    isKernelPointer: function(val) {
        if (typeof val !== 'bigint') return false;
        const hi = Number(val >> 48n);
        return (hi === 0xffff || hi === 0xffff8);
    },

    // Loggt einen Fehler persistent
    logError: function(error) {
        this.state.errors.push({
            time: Date.now(),
            stage: this.state.stage,
            message: error.message || String(error)
        });
        this.saveState();
        if (window.addLog) window.addLog('fail', '[DEBUG ERROR] ' + (error.message || error));
    },

    // Setzt die aktuelle Stage
    setStage: function(stage) {
        this.state.stage = stage;
        this.saveState();
    }
};

// Globaler Error-Handler für unbehandelte Fehler
window.onerror = function(msg, url, line, col, error) {
    window.KerlapseDebug.logError(error || msg);
    return false;
};

// Globaler Handler für unbehandelte Promise-Rejections
window.addEventListener('unhandledrejection', function(event) {
    window.KerlapseDebug.logError(event.reason || 'Promise rejection');
});

// Beim Start den letzten Zustand laden
window.KerlapseDebug.loadState();
