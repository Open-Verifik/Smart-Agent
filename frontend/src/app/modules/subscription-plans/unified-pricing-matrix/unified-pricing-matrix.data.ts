export type UnifiedPricingTab =
    | 'smartcheck'
    | 'smartfleet'
    | 'human'
    | 'liveness'
    | 'enroll'
    | 'access';

export interface UnifiedPricingRow {
    label: string;
    code?: string;
    badge?: string;
    /** Products whose live price fills this row (added up). Defaults to `code`. */
    priceFrom?: string[];
    payg: string;
    basic: string;
    plus: string;
    business: string;
    enterprise: string;
}

/**
 * Rows of the table. The page shows the prices of the database (`withLivePrices`); the ones written here
 * are what people see until those load, so keep them equal to production.
 */
export const UNIFIED_PRICING_TABLES: Record<UnifiedPricingTab, UnifiedPricingRow[]> = {
    smartcheck: [
        {
            label: 'Global SmartCheck API Discount (All 240+ Official Registries)',
            code: 'group: apiRequest',
            badge: 'Applied automatically',
            payg: 'List price',
            basic: '−$0.05 / req',
            plus: '−$0.10 / req',
            business: '−$0.15 / req',
            enterprise: '−$0.20 / req',
        },
        {
            label: 'Official Government ID & Citizen Lookups (51+ countries)',
            code: 'identity_validation (e.g. CO Cédula, MX CURP, PE DNI)',
            priceFrom: ['colombia_api_identity_lookup'],
            payg: '$0.300',
            basic: '$0.250',
            plus: '$0.200',
            business: '$0.150',
            enterprise: '$0.100',
        },
        {
            label: 'Business & KYB Official Registry Lookups (RUES, SAT, etc.)',
            code: 'business_validation',
            priceFrom: ['colombia_api_rues_v3'],
            payg: '$0.300',
            basic: '$0.250',
            plus: '$0.200',
            business: '$0.150',
            enterprise: '$0.100',
        },
        {
            label: 'Background & Criminal Record Checks',
            code: 'background_check',
            priceFrom: ['colombia_api_criminal_history'],
            payg: '$0.300',
            basic: '$0.250',
            plus: '$0.200',
            business: '$0.150',
            enterprise: '$0.100',
        },
        {
            label: 'Vehicle, License Plate & Driver Lookups (RUNT, SIMIT, etc.)',
            code: 'vehicle_validation',
            priceFrom: ['colombia_api_vehicle'],
            payg: '$0.300',
            basic: '$0.250',
            plus: '$0.200',
            business: '$0.150',
            enterprise: '$0.100',
        },
        {
            label: 'Global AML / Sanctions & PEP Screening (OFAC, UN, Interpol)',
            code: 'world_api_ofac, world_api_onu, world_api_interpol',
            priceFrom: ['world_api_ofac'],
            payg: '$0.100',
            basic: '$0.090',
            plus: '$0.080',
            business: '$0.070',
            enterprise: '$0.060',
        },
        {
            label: 'Global Phone Number Lookup & Carrier Intelligence',
            code: 'world_api_phone_lookup',
            payg: '$0.045',
            basic: '$0.040',
            plus: '$0.035',
            business: '$0.030',
            enterprise: '$0.025',
        },
        {
            label: 'SmartBatch, SmartReports & SmartFleet Orchestration Fee',
            payg: '$0.00',
            basic: '$0.00',
            plus: '$0.00',
            business: '$0.00',
            enterprise: '$0.00',
        },
    ],
    smartfleet: [
        {
            label: 'Global Plan API Discount (Applied Automatically — Zero Double-Billing)',
            code: 'group: apiRequest',
            badge: 'Same as SmartCheck',
            payg: 'List price',
            basic: '−$0.05 / req',
            plus: '−$0.10 / req',
            business: '−$0.15 / req',
            enterprise: '−$0.20 / req',
        },
        {
            label: 'SmartFleet Monitoring, Scheduling & Alerting Fee',
            badge: 'Included',
            payg: '$0.00',
            basic: '$0.00',
            plus: '$0.00',
            business: '$0.00',
            enterprise: '$0.00',
        },
        {
            label: 'Vehicle SOAT & RTM Complete Check (by Plate)',
            code: 'colombia_api_vehicle_complete_by_plate',
            payg: '$0.400',
            basic: '$0.350',
            plus: '$0.300',
            business: '$0.250',
            enterprise: '$0.200',
        },
        {
            label: 'Traffic Fines Check (by Plate or Driver Document)',
            code: 'colombia_api_simit_plate',
            payg: '$0.300',
            basic: '$0.250',
            plus: '$0.200',
            business: '$0.150',
            enterprise: '$0.100',
        },
        {
            label: 'Driver License Verification (Official Registry)',
            code: 'colombia_api_driver',
            payg: '$0.600',
            basic: '$0.550',
            plus: '$0.500',
            business: '$0.450',
            enterprise: '$0.400',
        },
        {
            label: 'Monitored Vehicles & Drivers Allowance',
            payg: '50 assets',
            basic: '100 assets',
            plus: '500 assets',
            business: '2,500 assets',
            enterprise: '10,000 assets',
        },
        {
            label: 'Sandbox Mobility Lab (Simulated Fleet Monitoring)',
            payg: '$0.00',
            basic: '$0.00',
            plus: '$0.00',
            business: '$0.00',
            enterprise: '$0.00',
        },
    ],
    human: [
        {
            label: 'HumanID Static Encrypt / QR (No Liveness)',
            code: 'human-ids',
            payg: '$0.080',
            basic: '$0.070',
            plus: '$0.070',
            business: '$0.070',
            enterprise: '$0.070',
        },
        {
            label: 'HumanID One-Time Liveness',
            code: 'human-id-liveness-one-time',
            payg: '$0.100',
            basic: '$0.095',
            plus: '$0.085',
            business: '$0.075',
            enterprise: '$0.070',
        },
        {
            label: 'HumanID Active User w/ Liveness (Unlimited checks/mo · waives SmartAccess MAU)',
            code: 'human-id-active-user',
            badge: 'Cheaper from the 3rd check/mo',
            payg: '$0.200/mo',
            basic: '$0.190/mo',
            plus: '$0.170/mo',
            business: '$0.150/mo',
            enterprise: '$0.140/mo',
        },
        {
            label: 'HumanID Decrypt (Live Face Unlock)',
            code: 'human-id-decrypt',
            payg: '$0.200',
            basic: '$0.190',
            plus: '$0.170',
            business: '$0.150',
            enterprise: '$0.140',
        },
        {
            label: 'HumanID Preview (Metadata Read)',
            code: 'human-id-preview',
            payg: '$0.001',
            basic: '$0.001',
            plus: '$0.001',
            business: '$0.001',
            enterprise: '$0.001',
        },
        {
            label: 'Stateless Face Compare 1:1 (Selfie vs. ID · zero storage)',
            code: 'face_recognition_compare',
            payg: '$0.030',
            basic: '$0.025',
            plus: '$0.020',
            business: '$0.015',
            enterprise: '$0.010',
        },
        {
            label: 'Optional Face Storage (Settings opt-in · disabled by default)',
            code: 'biometric_face_storage_gb',
            payg: '$10/GB/mo',
            basic: '$10/GB/mo',
            plus: '$10/GB/mo',
            business: '$10/GB/mo',
            enterprise: '$10/GB/mo',
        },
    ],
    liveness: [
        {
            label: 'Document OCR — Scan Agent',
            code: 'ocr_scan_agent',
            badge: 'Recommended',
            priceFrom: ['ocr_scan_gpt'],
            payg: '$0.070',
            basic: '$0.060',
            plus: '$0.050',
            business: '$0.040',
            enterprise: '$0.025',
        },
        {
            label: 'Document OCR — Scan Studio v3 (Specialized MRZ / PDF417)',
            code: 'ocr_scan_studio',
            payg: '$0.100',
            basic: '$0.090',
            plus: '$0.080',
            business: '$0.075',
            enterprise: '$0.070',
        },
        {
            label: 'Document Liveness (per document, all 4 checks)',
            code: 'document-liveness',
            payg: '$0.240',
            basic: '$0.190',
            plus: '$0.140',
            business: '$0.090',
            enterprise: '$0.040',
        },
        {
            label: 'AI Forensic Report (includeForensicReport)',
            payg: 'Included',
            basic: 'Included',
            plus: 'Included',
            business: 'Included',
            enterprise: 'Included',
        },
        {
            label: 'Quality / Blurry Image Retries (up to 3 free per session)',
            payg: '$0.00',
            basic: '$0.00',
            plus: '$0.00',
            business: '$0.00',
            enterprise: '$0.00',
        },
    ],
    enroll: [
        {
            label: 'SmartEnroll Registration Base Session',
            code: 'smart_enroll_unit',
            payg: '$0.00',
            basic: '$0.00',
            plus: '$0.00',
            business: '$0.00',
            enterprise: '$0.00',
        },
        {
            label: 'Core KYC Stack (Scan Agent + HumanID Liveness + Face 1:1)',
            badge: 'Best value',
            priceFrom: ['ocr_scan_gpt', 'human-id-liveness-one-time', 'face_recognition_compare'],
            payg: '$0.200',
            basic: '$0.180',
            plus: '$0.155',
            business: '$0.130',
            enterprise: '$0.105',
        },
        {
            label: 'Email OTP Verification',
            code: 'communication_global_email_otp',
            payg: '$0.010',
            basic: '$0.008',
            plus: '$0.006',
            business: '$0.004',
            enterprise: '$0.002',
        },
        {
            label: 'SMS OTP Delivery (Country-dynamic carrier rates · US from ~$0.015)',
            code: 'communication_messaging_sms',
            payg: 'Dynamic*',
            basic: '-10% mgn',
            plus: '-15% mgn',
            business: '-20% mgn',
            enterprise: 'Pass-thru',
        },
        {
            label: 'WhatsApp OTP Delivery (Country-dynamic Meta rates)',
            code: 'communication_global_messaging_whatsapp',
            payg: 'Dynamic*',
            basic: '-10% mgn',
            plus: '-15% mgn',
            business: '-20% mgn',
            enterprise: 'Pass-thru',
        },
        {
            label: 'Official Government ID Lookup (51+ countries)',
            priceFrom: ['colombia_api_identity_lookup'],
            payg: '$0.300',
            basic: '$0.250',
            plus: '$0.200',
            business: '$0.150',
            enterprise: '$0.100',
        },
        {
            label: 'Global AML / Sanctions Screening',
            priceFrom: ['world_api_ofac'],
            payg: '$0.100',
            basic: '$0.090',
            plus: '$0.080',
            business: '$0.070',
            enterprise: '$0.060',
        },
    ],
    access: [
        {
            label: 'Free Monthly Active Users (MAU) Included',
            badge: 'Every plan',
            payg: '50,000 / mo',
            basic: '50,000 / mo',
            plus: '50,000 / mo',
            business: '50,000 / mo',
            enterprise: '50,000 / mo',
        },
        {
            label: 'Active User (MAU) beyond the free 50,000 (waived if HumanID Active User)',
            code: 'smart_access_mau',
            badge: 'Zero double-billing',
            payg: '$0.020',
            basic: '$0.015',
            plus: '$0.012',
            business: '$0.009',
            enterprise: '$0.005',
        },
        {
            label: 'Passkey / OIDC / Magic Link / TOTP Delivery',
            payg: '$0.00',
            basic: '$0.00',
            plus: '$0.00',
            business: '$0.00',
            enterprise: '$0.00',
        },
        {
            label: 'Biometric Step-Up (HumanID One-Time Liveness)',
            code: 'smart_access_biometric_step_up',
            priceFrom: ['human-id-liveness-one-time'],
            payg: '$0.100',
            basic: '$0.095',
            plus: '$0.085',
            business: '$0.075',
            enterprise: '$0.070',
        },
        {
            label: 'SMS / WhatsApp OTP Delivery (Country-dynamic)',
            payg: 'Dynamic*',
            basic: 'Dynamic*',
            plus: 'Dynamic*',
            business: 'Dynamic*',
            enterprise: 'Dynamic*',
        },
        {
            label: 'Sandbox Authentication Testing',
            payg: '$0.00',
            basic: '$0.00',
            plus: '$0.00',
            business: '$0.00',
            enterprise: '$0.00',
        },
    ],
};

export function normalizeUnifiedPricingTab(focus?: string | null): UnifiedPricingTab {
    const raw = String(focus || '').toLowerCase();
    if (raw.includes('fleet')) return 'smartfleet';
    if (raw.includes('enroll') || raw.includes('business') || raw.includes('kyc')) return 'enroll';
    if (raw.includes('access') || raw.includes('mau')) return 'access';
    if (raw.includes('ocr') || raw.includes('scan') || raw.includes('liveness')) return 'liveness';
    if (raw.includes('human') || raw.includes('bio') || raw.includes('zelf')) return 'human';
    return 'smartcheck';
}
