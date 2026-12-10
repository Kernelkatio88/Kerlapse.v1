window.KerlapseUtils = {
    hex: function(val) { return '0x' + val.toString(16).padStart(16, '0'); },
    logStage: function(stage, status, msg) {
        let log = window.addLog || console.log;
        let color = status === 'OK' ? 'info' : (status === 'FAIL' ? 'error' : 'warn');
        log(color, `[STAGE ${stage}] ${status} - ${msg}`);
    },
    sleep: function(ms) { return new Promise(r => setTimeout(r, ms)); }
};

// NEU: Sendet Logs an den lokalen Proxy (wenn ?proxy=IP in der URL steht)
window.sendLogToProxy = function(msg) {
    try {
        const params = new URLSearchParams(window.location.search);
        const proxyIP = params.get('proxy');
        
        if (proxyIP) {
            fetch(`http://${proxyIP}:8080/log?msg=${encodeURIComponent(msg)}`, { 
                mode: 'no-cors' 
            }).catch(() => {}); 
        }
    } catch(e) {}
};
