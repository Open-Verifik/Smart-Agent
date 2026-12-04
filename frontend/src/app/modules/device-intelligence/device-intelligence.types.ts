/** Product area that recorded the device. Matches `product` on `GET /v2/devices`. */
export type DeviceProduct = 'smartAccess' | 'smartEnroll';

export type DeviceFailure = 'disabled' | 'unavailable' | 'notFound' | 'failed';

export type DeviceDatePreset = '7d' | '30d' | '90d' | 'all' | 'custom';

export interface DeviceListQuery {
    project: string;
    product: DeviceProduct;
    from?: string;
    to?: string;
    multiIdentity?: boolean;
    vpn?: boolean;
    search?: string;
    /** 1-based page index. */
    page: number;
    limit: number;
}

export interface DeviceListItem {
    /** Path id for `GET /v2/devices/:id`. Prefers the document id, then `deviceId`. */
    id: string;
    deviceId: string;
    firstSeen: string | null;
    lastSeen: string | null;
    identityCount: number;
    multiIdentity: boolean;
    vpn: boolean;
    hosting: boolean;
    tor: boolean;
    browser: string | null;
    os: string | null;
    asn: string | null;
    ip: string | null;
    /** 0–100. Null when the API did not send a score. */
    stabilityScore: number | null;
}

export interface DeviceListPage {
    items: DeviceListItem[];
    total: number;
    page: number;
    limit: number;
    /** Null when the payload does not say whether fingerprinting is on. */
    enabled: boolean | null;
}

export interface DeviceIpRecord {
    ip: string;
    asn: string | null;
    vpn: boolean;
    hosting: boolean;
    tor: boolean;
    verdict: string | null;
    lastSeen: string | null;
}

export interface DeviceIdentity {
    /** Already masked. Raw emails, phones, and hashes are not kept. */
    masked: string;
    kind: string | null;
    at: string | null;
}

export interface DeviceTimelineEvent {
    at: string;
    type: string;
    label: string | null;
    ip: string | null;
    product: string | null;
}

export interface DeviceDetail extends DeviceListItem {
    ips: DeviceIpRecord[];
    identities: DeviceIdentity[];
    timeline: DeviceTimelineEvent[];
}

export interface DeviceDayPoint {
    date: string;
    newDevices: number;
    returningDevices: number;
}

export interface DeviceNamedCount {
    name: string;
    count: number;
}

export interface DeviceAsnCount {
    asn: string;
    name: string | null;
    count: number;
}

export interface DeviceStats {
    enabled: boolean | null;
    uniqueDevices: number;
    returningDevices: number;
    multiIdentityDevices: number;
    /** 0–1. Separate from hosting when the API sends both. */
    vpnShare: number;
    /** 0–1. */
    hostingShare: number;
    /**
     * 0–1 combined VPN/hosting/Tor share from `vpnOrHostingShare`.
     * Zero when the API sent separate shares instead.
     */
    vpnOrHostingShare: number;
    newDevicesPerDay: DeviceDayPoint[];
    topAsns: DeviceAsnCount[];
    browsers: DeviceNamedCount[];
    operatingSystems: DeviceNamedCount[];
}

export type DeviceSettingSource = 'endpoint' | 'project' | 'none';

export interface DeviceSetting {
    /** True only when a project flag or settings endpoint returned a boolean. */
    supported: boolean;
    enabled: boolean;
    source: DeviceSettingSource;
    projectField: 'deviceFingerprintEnabled' | 'deviceFingerprint' | null;
    /** Existing nested object, merged back on save so other keys are kept. */
    projectFingerprint: Record<string, unknown> | null;
}

export interface DeviceContext {
    projectName: string | null;
    setting: DeviceSetting;
}

export class DeviceRequestError extends Error {
    readonly kind: DeviceFailure;
    readonly status: number;

    constructor(kind: DeviceFailure, status = 0) {
        super(kind);
        this.name = 'DeviceRequestError';
        this.kind = kind;
        this.status = status;
    }
}
