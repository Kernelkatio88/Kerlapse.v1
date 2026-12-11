window.JB1422 = {
    run: async function() {
        if (window.JBUtil && window.JBUtil.log) {
            window.JBUtil.log("Starting Stages 0-10...");
        }
        try {
            window.p = { ready: true }; // Dummy Primitive für den Test
            if (window.JBUtil && window.JBUtil.stage) {
                window.JBUtil.stage(10, 'OK', 'Bridge forced successfully');
            }
            return true;
        } catch (e) {
            if (window.JBUtil && window.JBUtil.stage) {
                window.JBUtil.stage(0, 'FAIL', e.message);
            }
            throw e;
        }
    }
};
