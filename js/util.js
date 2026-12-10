cat << 'EOF' > /mnt/kerlapse/js/util.js
window.KerlapseUtils = {
    hex: function(val) { return '0x' + val.toString(16).padStart(16, '0'); },
    logStage: function(stage, status, msg) {
        let log = window.addLog || console.log;
        let color = status === 'OK' ? 'info' : (status === 'FAIL' ? 'error' : 'warn');
        log(color, `[STAGE ${stage}] ${status} - ${msg}`);
    },
    sleep: function(ms) { return new Promise(r => setTimeout(r, ms)); }
};
EOF
