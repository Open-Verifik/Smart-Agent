const isLocalVerifikApp = () =>
    typeof window !== 'undefined' && window.location.hostname === 'verifik.app';

const localDefaults = {
    production: false,
    thisUrl: 'http://localhost:4201',
    baseUrl: 'http://localhost:3006',
    smartAgentUrl: 'http://localhost:3060',
    apiUrl: 'http://localhost:3001',
    /** The live tours of SmartEnroll, SmartBusiness and Smart Access. The production page can't be put in a frame. */
    toursUrl: 'https://sandbox-access.verifik.co',
    documentationBaseUrl: 'https://docs.verifik.co',
    appUrl: 'https://verifik.app',
    projectId: '6266193db77ccc8111730c90',
    loginProjectFlowId: '658ed28b0990f300134d7b78',
    plateReportProjectId: '6ad24bdb2467ba37a62beb72',
    plateReportFlowId: '6ad251f62467ba37a62beb7d',
    plateReportTemplateId: '6ac91b76da239e3e07b95270',
    /** Hero kicker on the standalone plate report (white-label domains can override in prod). */
    plateReportBrandTitle: 'Verifik',
    kycBaseUrl: 'https://access.app',
    smartEnrollV4Available: true,
    /** The new pages where a company verifies. */
    companyFileAvailable: true,
    /** The redesigned screens. */
    newScreensAvailable: true,
    rpcUrl: 'https://api.avax.network/ext/bc/C/rpc',
    allowLoopbackConnectOrigins: true,
    vkaContractAddress: '0x8fc4b00689812f449723CB473E0A7C060b10eD3f',
    tokenTicker: 'VKA',
    x402PaymentContract: '0x5e3C7c44e5d76fa5517378582B824046cBDcFfCD',
    reputationRegistryContract: '0x310247955605c357628F51e94b3E5A20225C71a4',
    priorityFeeTipGwei: '5',
    chainId: 43114,
    isTestnet: false,
};

const verifikAppOverrides = {
    get thisUrl(): string {
        return 'https://verifik.app';
    },
    get baseUrl(): string {
        return 'https://verifik.app';
    },
    get apiUrl(): string {
        return 'https://verifik.app';
    },
    get appUrl(): string {
        return 'https://verifik.app';
    },
    smartAgentUrl: 'http://localhost:3060',
    kycBaseUrl: 'https://access.app',
};

export const environment = new Proxy(localDefaults, {
    get(target, prop, receiver) {
        if (isLocalVerifikApp() && prop in verifikAppOverrides) {
            return Reflect.get(verifikAppOverrides, prop, receiver);
        }

        return Reflect.get(target, prop, receiver);
    },
});
