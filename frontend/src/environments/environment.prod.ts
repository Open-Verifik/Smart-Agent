const STAGING_HOSTS = new Set(['staging.verifik.co', 'x402.on-forge.com']);
const SANDBOX_HOSTS = new Set(['sandbox.verifik.co']);

const isStaging = (): boolean => {
    if (typeof window === 'undefined') return false;

    return STAGING_HOSTS.has(window.location.hostname);
};

const isSandbox = (): boolean => {
    if (typeof window === 'undefined') return false;

    return SANDBOX_HOSTS.has(window.location.hostname);
};

const sameOrigin = (): string => (typeof window === 'undefined' ? '' : window.location.origin);

// Public staging API. ai.verifik.co and app.verifik.co ship this file.
// Forge staging (`npm run build:staging`) uses environment.staging.ts so the
// internal sandbox API host is not compiled into the production bundle.
const STAGING_API_URL = 'https://staging-api.verifik.co';
const STAGING_APP_URL = 'https://staging.verifik.co';
const PRODUCTION_API_URL = 'https://api.verifik.co';

export const environment = {
    production: true,
    get baseUrl(): string {
        if (isSandbox()) return sameOrigin();

        return isStaging() ? STAGING_API_URL : PRODUCTION_API_URL;
    },
    get smartAgentUrl(): string {
        if (isSandbox()) return sameOrigin();

        return isStaging() ? STAGING_APP_URL : 'https://ai.verifik.co';
    },
    get apiUrl(): string {
        if (isSandbox()) return sameOrigin();

        return isStaging() ? STAGING_API_URL : PRODUCTION_API_URL;
    },
    get appUrl(): string {
        if (isSandbox()) return sameOrigin();

        return isStaging() ? STAGING_APP_URL : 'https://prod.verifik.co';
    },
    /** SPA origin (matches dev `environment.thisUrl`); used for redirects / dev sample data. */
    get thisUrl(): string {
        if (isSandbox()) return sameOrigin();

        return isStaging() ? STAGING_APP_URL : 'https://ai.verifik.co';
    },
    get projectId(): string {
        return isStaging() || isSandbox() ? '6266193db77ccc8111730c90' : '6332941ccde4f719d9c00f9e';
    },
    get loginProjectFlowId(): string {
        return isStaging() || isSandbox() ? '658ed28b0990f300134d7b78' : '6332941ccde4f719d9c00f9f';
    },
    get plateReportProjectId(): string {
        return '6ad24bdb2467ba37a62beb72';
    },
    get plateReportFlowId(): string {
        return '6ad251f62467ba37a62beb7d';
    },
    get plateReportTemplateId(): string {
        return '6ac91b76da239e3e07b95270';
    },
    get plateReportBrandTitle(): string {
        return 'Verifik';
    },
    get kycBaseUrl(): string {
        return isStaging() || isSandbox() ? 'https://sandbox-access.verifik.co' : 'https://access.verifik.co';
    },
    /** SmartEnroll v4 is only hosted on sandbox-access. At its release this becomes true everywhere, with the API's own check. */
    get smartEnrollV4Available(): boolean {
        return isStaging() || isSandbox();
    },
    /** The new pages where a company verifies. Production doesn't host them yet. */
    get companyFileAvailable(): boolean {
        return isStaging() || isSandbox();
    },
    /** Shows the switch between today's design and a new one. Never where customers are. */
    get designSwitchAvailable(): boolean {
        return isStaging() || isSandbox();
    },
    get documentationBaseUrl(): string {
        return 'https://docs.verifik.co';
    },
    // Blockchain Config — browsers use the keyless public C-Chain RPC.
    // Paid provider URLs stay on the backend (`X402_AVAX_RPC_URL` / `AVALANCHE_C_CHAIN_RPC_URL`).
    rpcUrl: 'https://api.avax.network/ext/bc/C/rpc',
    allowLoopbackConnectOrigins: false,
    tokenTicker: 'VKA',
    vkaContractAddress: '0x8fc4b00689812f449723CB473E0A7C060b10eD3f',
    // Mainnet Contracts
    x402PaymentContract: '0x5e3C7c44e5d76fa5517378582B824046cBDcFfCD',
    reputationRegistryContract: '0x310247955605c357628F51e94b3E5A20225C71a4',
    priorityFeeTipGwei: '5',
    // Network Configuration
    chainId: 43114, // Avalanche Mainnet (43113 = Fuji Testnet)
    isTestnet: false, // Explicitly set to false for mainnet
};
