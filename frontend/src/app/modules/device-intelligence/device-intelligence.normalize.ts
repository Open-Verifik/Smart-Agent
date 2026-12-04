import type {
    DeviceAsnCount,
    DeviceDayPoint,
    DeviceDetail,
    DeviceFailure,
    DeviceIdentity,
    DeviceIpRecord,
    DeviceListItem,
    DeviceListPage,
    DeviceListQuery,
    DeviceNamedCount,
    DeviceSetting,
    DeviceStats,
    DeviceTimelineEvent,
} from './device-intelligence.types';

const DISABLED_CODES = new Set([
    'device_fingerprint_disabled',
    'devices_disabled',
    'feature_disabled',
    'fingerprint_disabled',
]);

export const emptySetting = (): DeviceSetting => ({
    supported: false,
    enabled: false,
    source: 'none',
    projectField: null,
    projectFingerprint: null,
});

export const isRecord = (value: unknown): value is Record<string, unknown> =>
    !!value && typeof value === 'object' && !Array.isArray(value);

const text = (value: unknown): string | null => {
    if (typeof value === 'number' && Number.isFinite(value)) return String(value);
    if (typeof value !== 'string') return null;
    const trimmed = value.trim();
    return trimmed ? trimmed : null;
};

const integer = (value: unknown): number | null => {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string' && value.trim() && Number.isFinite(Number(value)))
        return Number(value);
    return null;
};

const flag = (value: unknown): boolean | null => (typeof value === 'boolean' ? value : null);

const firstText = (source: Record<string, unknown>, keys: string[]): string | null => {
    for (const key of keys) {
        const value = text(source[key]);
        if (value) return value;
    }
    return null;
};

const nestedRecord = (
    source: Record<string, unknown>,
    key: string
): Record<string, unknown> | null => {
    const value = source[key];
    return isRecord(value) ? value : null;
};

/** 0–1 ratios stay ratios. Values from 1 to 100 are treated as percents. */
export const asShare = (value: unknown): number | null => {
    const parsed = integer(value);
    if (parsed === null || parsed < 0) return null;
    if (parsed <= 1) return parsed;
    if (parsed <= 100) return parsed / 100;
    return null;
};

/** Scores at or below 1 are ratios. Larger scores are already on a 0–100 scale. */
export const asStability = (value: unknown): number | null => {
    const parsed = integer(value);
    if (parsed === null || parsed < 0) return null;
    const score = parsed <= 1 ? parsed * 100 : parsed;
    return Math.max(0, Math.min(100, Math.round(score)));
};

const readEnabled = (source: Record<string, unknown>): boolean | null => {
    const direct =
        flag(source['enabled']) ??
        flag(source['deviceFingerprintEnabled']) ??
        flag(source['deviceFingerprintingEnabled']);
    if (direct !== null) return direct;
    const nested =
        nestedRecord(source, 'deviceFingerprint') ?? nestedRecord(source, 'deviceFingerprinting');
    if (nested && typeof nested['enabled'] === 'boolean') return nested['enabled'];
    return null;
};

const looksLikeHash = (value: string): boolean => /^[a-f0-9]{32,}$/i.test(value);

/** Mask an address or phone if a raw value slips through. Hashes are dropped. */
export const maskIdentityValue = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed || looksLikeHash(trimmed)) return null;
    if (trimmed.includes('@')) {
        const [user, domain] = trimmed.split('@');
        const head = user.slice(0, 1) || '•';
        return `${head}•••@${domain}`;
    }
    const digits = trimmed.replace(/[^\d]/g, '');
    if (digits.length >= 6 && digits.length >= trimmed.replace(/[\s()+-]/g, '').length) {
        return `•••${digits.slice(-2)}`;
    }
    if (trimmed.includes('•') || trimmed.includes('*')) return trimmed;
    return trimmed;
};

const formatAsn = (value: string | null): string | null =>
    value && /^\d+$/.test(value) ? `AS${value}` : value;

const verdictFlags = (value: string | null): { vpn: boolean; hosting: boolean; tor: boolean } => {
    const text = (value || '').toLowerCase();
    return {
        vpn: /vpn|proxy/.test(text),
        hosting: /host|datacenter|data center/.test(text),
        tor: /\btor\b/.test(text),
    };
};

const readCode = (body: unknown): string => {
    if (!isRecord(body)) return '';
    const error = isRecord(body['error']) ? body['error'] : null;
    return (
        text(body['code']) ||
        text(body['errorCode']) ||
        text(error?.['code']) ||
        ''
    ).toLowerCase();
};

const readMessage = (body: unknown): string => {
    if (!isRecord(body)) return '';
    const error = isRecord(body['error']) ? body['error'] : null;
    return text(body['message']) || text(error?.['message']) || '';
};

export const classifyFailure = (
    status: number,
    body: unknown,
    resource: 'list' | 'detail' | 'stats' | 'settings'
): DeviceFailure => {
    const code = readCode(body);
    const message = readMessage(body).toLowerCase();
    if (
        DISABLED_CODES.has(code) ||
        (message.includes('fingerprint') && /disabled|not enabled|turned off/.test(message))
    ) {
        return 'disabled';
    }
    if (resource === 'detail' && status === 404) return 'notFound';
    if (status === 404 || status === 501 || status === 0) return 'unavailable';
    return 'failed';
};

const unwrapObject = (body: unknown): Record<string, unknown> => {
    if (!isRecord(body)) return {};
    const data = body['data'];
    if (isRecord(data)) return data;
    return body;
};

const listRows = (body: unknown): { rows: unknown[]; meta: Record<string, unknown> } => {
    if (Array.isArray(body)) return { rows: body, meta: {} };
    if (!isRecord(body)) return { rows: [], meta: {} };
    const candidates = [body['data'], body['devices'], body['items'], body['results']];
    for (const candidate of candidates) {
        if (Array.isArray(candidate)) return { rows: candidate, meta: body };
    }
    const data = isRecord(body['data']) ? body['data'] : null;
    if (data) {
        for (const key of ['devices', 'items', 'results', 'data']) {
            if (Array.isArray(data[key]))
                return { rows: data[key] as unknown[], meta: { ...body, ...data } };
        }
    }
    return { rows: [], meta: body };
};

const browserOf = (row: Record<string, unknown>): string | null => {
    const signals =
        nestedRecord(row, 'signals') ?? nestedRecord(row, 'userAgent') ?? nestedRecord(row, 'ua');
    return (
        firstText(row, ['browser', 'browserName']) ||
        (signals ? firstText(signals, ['browser', 'browserName']) : null)
    );
};

const osOf = (row: Record<string, unknown>): string | null => {
    const signals =
        nestedRecord(row, 'signals') ?? nestedRecord(row, 'userAgent') ?? nestedRecord(row, 'ua');
    return (
        firstText(row, ['os', 'osName', 'platform']) ||
        (signals ? firstText(signals, ['os', 'osName', 'platform']) : null)
    );
};

const networkOf = (
    row: Record<string, unknown>
): { vpn: boolean; hosting: boolean; tor: boolean; asn: string | null; ip: string | null } => {
    const network = nestedRecord(row, 'network');
    const reason =
        firstText(row, ['networkReason', 'verdict']) ||
        (network ? firstText(network, ['verdict', 'reason']) : null);
    const fromReason = verdictFlags(reason);
    const vpn = flag(row['vpn']) ?? (network ? flag(network['vpn']) : null) ?? fromReason.vpn;
    const hosting =
        flag(row['hosting']) ?? (network ? flag(network['hosting']) : null) ?? fromReason.hosting;
    const tor = flag(row['tor']) ?? (network ? flag(network['tor']) : null) ?? fromReason.tor;
    const asnList = Array.isArray(row['asn'])
        ? row['asn']
        : Array.isArray(row['asns'])
          ? row['asns']
          : null;
    const asn =
        firstText(row, ['asn', 'primaryAsn']) ||
        (network ? firstText(network, ['asn']) : null) ||
        (asnList ? text(asnList[0]) : null);
    const ipList = Array.isArray(row['ips']) ? row['ips'] : null;
    const firstIp = ipList?.find((entry) => typeof entry === 'string' || isRecord(entry));
    const ipFromList =
        typeof firstIp === 'string'
            ? firstIp
            : isRecord(firstIp)
              ? firstText(firstIp, ['ip', 'address', 'masked'])
              : null;
    const ip =
        firstText(row, ['ip', 'ipMasked', 'maskedIp']) ||
        (network ? firstText(network, ['ip']) : null) ||
        ipFromList;
    return { vpn, hosting, tor, asn: formatAsn(asn), ip };
};

const identityCountOf = (row: Record<string, unknown>, identities: unknown): number => {
    const explicit = integer(
        row['identityCount'] ?? row['linkedIdentitiesCount'] ?? row['identitiesCount']
    );
    if (explicit !== null) return Math.max(0, Math.round(explicit));
    if (Array.isArray(identities)) return identities.length;
    if (flag(row['multiIdentity']) === true) return 2;
    return 0;
};

export const normalizeListItem = (value: unknown): DeviceListItem | null => {
    if (!isRecord(value)) return null;
    const deviceId = firstText(value, ['deviceId', 'device_id']);
    const documentId = firstText(value, ['id', '_id']);
    const id = documentId || deviceId;
    if (!id) return null;
    const identities = value['identities'];
    const identityCount = identityCountOf(value, identities);
    const network = networkOf(value);
    const multiFlag = flag(value['multiIdentity']);
    return {
        id,
        deviceId: deviceId || id,
        firstSeen: firstText(value, ['firstSeen', 'first_seen']),
        lastSeen: firstText(value, ['lastSeen', 'last_seen', 'updatedAt']),
        identityCount,
        multiIdentity: multiFlag ?? identityCount > 1,
        vpn: network.vpn,
        hosting: network.hosting,
        tor: network.tor,
        browser: browserOf(value),
        os: osOf(value),
        asn: network.asn,
        ip: network.ip,
        stabilityScore: asStability(
            value['stabilityScore'] ?? value['stability'] ?? value['confidence']
        ),
    };
};

export const normalizeList = (
    body: unknown,
    fallback: Pick<DeviceListQuery, 'page' | 'limit'>
): DeviceListPage => {
    const { rows, meta } = listRows(body);
    const items = rows.map(normalizeListItem).filter((row): row is DeviceListItem => !!row);
    const data = isRecord(meta['data']) ? meta['data'] : null;
    return {
        items,
        total:
            integer(meta['total'] ?? meta['count'] ?? meta['totalDocs'] ?? data?.['total']) ??
            items.length,
        page: integer(meta['page'] ?? data?.['page']) ?? fallback.page,
        limit:
            integer(meta['limit'] ?? meta['perPage'] ?? data?.['limit'] ?? data?.['perPage']) ??
            fallback.limit,
        enabled: readEnabled(meta) ?? (data ? readEnabled(data) : null),
    };
};

const normalizeIp = (value: unknown): DeviceIpRecord | null => {
    if (typeof value === 'string' && value.trim()) {
        return {
            ip: value.trim(),
            asn: null,
            vpn: false,
            hosting: false,
            tor: false,
            verdict: null,
            lastSeen: null,
        };
    }
    if (!isRecord(value)) return null;
    const ip = firstText(value, ['ip', 'address', 'masked', 'value']);
    if (!ip) return null;
    const verdict = firstText(value, ['verdict', 'reason', 'networkReason']);
    const fromVerdict = verdictFlags(verdict);
    return {
        ip,
        asn: formatAsn(firstText(value, ['asn', 'as', 'asnName'])),
        vpn: flag(value['vpn']) ?? fromVerdict.vpn,
        hosting: flag(value['hosting']) ?? fromVerdict.hosting,
        tor: flag(value['tor']) ?? fromVerdict.tor,
        verdict,
        lastSeen: firstText(value, ['lastSeen', 'last_seen', 'at', 'seenAt']),
    };
};

const normalizeIdentity = (value: unknown): DeviceIdentity | null => {
    if (typeof value === 'string') {
        const masked = maskIdentityValue(value);
        return masked ? { masked, kind: null, at: null } : null;
    }
    if (!isRecord(value)) return null;
    const explicit = firstText(value, [
        'masked',
        'mask',
        'label',
        'display',
        'maskedEmail',
        'maskedPhone',
        'emailMasked',
        'phoneMasked',
    ]);
    const raw = explicit || firstText(value, ['email', 'phone', 'userId', 'name']);
    const masked = raw ? maskIdentityValue(raw) : null;
    if (!masked && !firstText(value, ['kind', 'type'])) return null;
    return {
        masked: masked || '••••',
        kind: firstText(value, ['kind', 'type']),
        at: firstText(value, ['at', 'seenAt', 'createdAt', 'lastSeen']),
    };
};

const normalizeEvent = (value: unknown): DeviceTimelineEvent | null => {
    if (!isRecord(value)) return null;
    const at = firstText(value, ['at', 'createdAt', 'timestamp', 'seenAt', 'date']);
    if (!at) return null;
    return {
        at,
        type: firstText(value, ['type', 'event', 'name', 'action']) || 'seen',
        label: firstText(value, ['label', 'message', 'summary', 'description']),
        ip: firstText(value, ['ip', 'ipMasked']),
        product: firstText(value, ['product']),
    };
};

const collection = (source: Record<string, unknown>, keys: string[]): unknown[] => {
    for (const key of keys) {
        if (Array.isArray(source[key])) return source[key] as unknown[];
    }
    return [];
};

export const normalizeDetail = (body: unknown): DeviceDetail | null => {
    const source = unwrapObject(body);
    const item = normalizeListItem(source);
    if (!item) return null;
    const identities = collection(source, ['identities', 'linkedIdentities'])
        .map(normalizeIdentity)
        .filter((row): row is DeviceIdentity => !!row);
    const ips = collection(source, ['ips', 'ipRecords', 'addresses', 'networks'])
        .map(normalizeIp)
        .filter((row): row is DeviceIpRecord => !!row);
    const asnRows = collection(source, ['asns'])
        .map((entry) => {
            if (typeof entry === 'number' || typeof entry === 'string') {
                const asn = formatAsn(text(entry));
                return asn
                    ? {
                          ip: asn,
                          asn,
                          vpn: false,
                          hosting: false,
                          tor: false,
                          verdict: null,
                          lastSeen: null,
                      }
                    : null;
            }
            return normalizeIp(entry);
        })
        .filter((row): row is DeviceIpRecord => !!row)
        .filter((row) => !ips.some((ip) => ip.asn && row.asn && ip.asn === row.asn));
    const timeline = collection(source, ['timeline', 'events', 'history', 'activity'])
        .map(normalizeEvent)
        .filter((row): row is DeviceTimelineEvent => !!row)
        .sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));
    const identityCount =
        identities.length > item.identityCount ? identities.length : item.identityCount;
    return {
        ...item,
        identityCount,
        multiIdentity: item.multiIdentity || identityCount > 1,
        ips: [...ips, ...asnRows],
        identities,
        timeline,
        stabilityScore:
            asStability(source['stabilityScore'] ?? source['stability'] ?? source['confidence']) ??
            item.stabilityScore,
    };
};

const namedCounts = (value: unknown, nameKeys: string[]): DeviceNamedCount[] => {
    if (Array.isArray(value)) {
        return value
            .map((entry) => {
                if (!isRecord(entry)) return null;
                const name = firstText(entry, nameKeys);
                const count = integer(entry['count'] ?? entry['devices'] ?? entry['total']);
                if (!name || count === null) return null;
                return { name, count: Math.max(0, Math.round(count)) };
            })
            .filter((entry): entry is DeviceNamedCount => !!entry);
    }
    if (!isRecord(value)) return [];
    return Object.entries(value)
        .map(([name, count]) => {
            const parsed = integer(count);
            if (!name || parsed === null) return null;
            return { name, count: Math.max(0, Math.round(parsed)) };
        })
        .filter((entry): entry is DeviceNamedCount => !!entry)
        .sort((a, b) => b.count - a.count);
};

const dayPoints = (value: unknown): DeviceDayPoint[] => {
    if (!Array.isArray(value)) return [];
    return value
        .map((entry) => {
            if (!isRecord(entry)) return null;
            const date = firstText(entry, ['date', 'day', 'at']);
            if (!date) return null;
            return {
                date,
                newDevices: Math.max(
                    0,
                    Math.round(
                        integer(
                            entry['newDevices'] ??
                                entry['new'] ??
                                entry['created'] ??
                                entry['count'] ??
                                entry['unique']
                        ) ?? 0
                    )
                ),
                returningDevices: Math.max(
                    0,
                    Math.round(
                        integer(
                            entry['returningDevices'] ??
                                entry['returning'] ??
                                entry['returningDevicesCount']
                        ) ?? 0
                    )
                ),
            };
        })
        .filter((entry): entry is DeviceDayPoint => !!entry);
};

const asnCounts = (value: unknown): DeviceAsnCount[] => {
    if (!Array.isArray(value)) return [];
    return value
        .map((entry) => {
            if (!isRecord(entry)) return null;
            const asn = formatAsn(firstText(entry, ['asn', 'as', 'id']));
            const count = integer(entry['count'] ?? entry['devices'] ?? entry['total']);
            if (!asn || count === null) return null;
            const name = firstText(entry, ['name', 'organization', 'org']);
            return {
                asn,
                name: name && name !== asn ? name : null,
                count: Math.max(0, Math.round(count)),
            };
        })
        .filter((entry): entry is DeviceAsnCount => !!entry);
};

const shareFromCounts = (count: number | null, total: number): number => {
    if (count === null || total <= 0) return 0;
    return Math.max(0, Math.min(1, count / total));
};

export const normalizeStats = (body: unknown): DeviceStats => {
    const source = unwrapObject(body);
    const totals = nestedRecord(source, 'totals') ?? {};
    const unique = Math.max(
        0,
        Math.round(
            integer(
                source['uniqueDevices'] ??
                    source['unique'] ??
                    totals['uniqueDevices'] ??
                    totals['unique']
            ) ?? 0
        )
    );
    const returning = Math.max(
        0,
        Math.round(
            integer(
                source['returningDevices'] ??
                    source['returning'] ??
                    totals['returningDevices'] ??
                    totals['returning']
            ) ?? 0
        )
    );
    const multi = Math.max(
        0,
        Math.round(
            integer(
                source['multiIdentityDevices'] ??
                    source['devicesWithMultipleIdentities'] ??
                    source['multiIdentity'] ??
                    totals['multiIdentityDevices'] ??
                    totals['multiIdentity']
            ) ?? 0
        )
    );
    const network =
        nestedRecord(source, 'vpnHostingShare') ?? nestedRecord(source, 'network') ?? {};
    const vpnRecord = isRecord(source['vpn'])
        ? source['vpn']
        : isRecord(network['vpn'])
          ? network['vpn']
          : null;
    const hostingRecord = isRecord(source['hosting'])
        ? source['hosting']
        : isRecord(network['hosting'])
          ? network['hosting']
          : null;
    const vpnCount = integer(
        source['vpnDevices'] ?? network['vpnDevices'] ?? vpnRecord?.['devices']
    );
    const hostingCount = integer(
        source['hostingDevices'] ?? network['hostingDevices'] ?? hostingRecord?.['devices']
    );
    const vpnShare =
        asShare(
            source['vpnShare'] ?? vpnRecord?.['share'] ?? (vpnRecord ? null : network['vpn'])
        ) ?? shareFromCounts(vpnCount, unique);
    const hostingShare =
        asShare(
            source['hostingShare'] ??
                hostingRecord?.['share'] ??
                (hostingRecord ? null : network['hosting'])
        ) ?? shareFromCounts(hostingCount, unique);
    const perDay = dayPoints(
        source['newDevicesPerDay'] ?? source['perDay'] ?? source['daily'] ?? source['series']
    );
    return {
        enabled: readEnabled(source),
        uniqueDevices: unique,
        returningDevices: returning,
        multiIdentityDevices: multi,
        vpnShare,
        hostingShare,
        vpnOrHostingShare:
            vpnShare > 0 || hostingShare > 0
                ? 0
                : (asShare(source['vpnOrHostingShare'] ?? source['vpnHostingShare']) ??
                  shareFromCounts(integer(source['vpnOrHostingDevices']), unique)),
        newDevicesPerDay: perDay,
        topAsns: asnCounts(source['topAsns'] ?? source['asns'] ?? source['topAsn']),
        browsers: namedCounts(
            source['browsers'] ?? source['browserBreakdown'] ?? source['byBrowser'],
            ['name', 'browser', 'label']
        ),
        operatingSystems: namedCounts(
            source['operatingSystems'] ?? source['osBreakdown'] ?? source['byOs'] ?? source['os'],
            ['name', 'os', 'label']
        ),
    };
};

export const readProjectSetting = (body: unknown): DeviceSetting => {
    const project = unwrapObject(body);
    if (typeof project['deviceFingerprintEnabled'] === 'boolean') {
        return {
            supported: true,
            enabled: project['deviceFingerprintEnabled'],
            source: 'project',
            projectField: 'deviceFingerprintEnabled',
            projectFingerprint: null,
        };
    }
    const nested = nestedRecord(project, 'deviceFingerprint');
    if (nested && typeof nested['enabled'] === 'boolean') {
        return {
            supported: true,
            enabled: nested['enabled'],
            source: 'project',
            projectField: 'deviceFingerprint',
            projectFingerprint: nested,
        };
    }
    const settings = nestedRecord(project, 'settings');
    if (settings) {
        const fromSettings = readProjectSetting(settings);
        if (fromSettings.supported) return fromSettings;
    }
    return emptySetting();
};

export const readEndpointSetting = (body: unknown): DeviceSetting | null => {
    const source = unwrapObject(body);
    const enabled = readEnabled(source);
    if (enabled === null) return null;
    return {
        supported: true,
        enabled,
        source: 'endpoint',
        projectField: null,
        projectFingerprint: null,
    };
};

export const projectNameOf = (body: unknown): string | null => {
    const project = unwrapObject(body);
    return firstText(project, ['name']);
};
