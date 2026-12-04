import { DateTime } from 'luxon';
import type { DeviceDetail, DeviceListPage, DeviceStats } from './device-intelligence.types';

const iso = (day: DateTime): string => day.toUTC().toISO() ?? day.toISO() ?? '';

/** Sample payloads for local preview (`?preview=sample` on a non-production build). */
export const sampleDeviceStats = (now = DateTime.local()): DeviceStats => {
    const days = Array.from({ length: 14 }, (_, index) => {
        const day = now.minus({ days: 13 - index }).startOf('day');
        const wave = (index % 5) + 1;
        return {
            date: day.toISODate() ?? '',
            newDevices: wave + (index % 3 === 0 ? 2 : 0),
            returningDevices: index < 3 ? 0 : Math.max(1, wave - 1),
        };
    });
    return {
        enabled: true,
        uniqueDevices: 48,
        returningDevices: 19,
        multiIdentityDevices: 3,
        vpnShare: 0.125,
        hostingShare: 0.0625,
        vpnOrHostingDevices: 9,
        vpnOrHostingShare: 0,
        newDevicesPerDay: days,
        topAsns: [
            { asn: 'AS3816', name: 'Columbus Networks', count: 11 },
            { asn: 'AS13489', name: 'ETB', count: 7 },
            { asn: 'AS10620', name: 'Telmex Colombia', count: 6 },
            { asn: 'AS16509', name: 'Amazon', count: 3 },
        ],
        browsers: [
            { name: 'Chrome', count: 31 },
            { name: 'Safari', count: 9 },
            { name: 'Edge', count: 5 },
            { name: 'Firefox', count: 3 },
        ],
        operatingSystems: [
            { name: 'Windows', count: 22 },
            { name: 'Android', count: 14 },
            { name: 'macOS', count: 7 },
            { name: 'iOS', count: 5 },
        ],
    };
};

export const sampleDeviceList = (now = DateTime.local()): DeviceListPage => ({
    enabled: true,
    total: 4,
    page: 1,
    limit: 10,
    items: [
        {
            id: '6640aa01aa01aa01aa01aa01',
            deviceId: 'dev_7f3a91c2e81b',
            product: 'smartAccess',
            firstSeen: iso(now.minus({ days: 18 })),
            lastSeen: iso(now.minus({ hours: 2 })),
            identityCount: 3,
            multiIdentity: true,
            vpn: true,
            hosting: false,
            tor: false,
            browser: 'Chrome',
            os: 'Windows',
            asn: 'AS16509',
            ip: '18.204.•••.14',
            stabilityScore: 62,
        },
        {
            id: '6640aa01aa01aa01aa01aa02',
            deviceId: 'dev_b104ee80c33a',
            product: 'smartAccess',
            firstSeen: iso(now.minus({ days: 6 })),
            lastSeen: iso(now.minus({ hours: 5 })),
            identityCount: 1,
            multiIdentity: false,
            vpn: false,
            hosting: false,
            tor: false,
            browser: 'Safari',
            os: 'iOS',
            asn: 'AS3816',
            ip: '181.49.•••.88',
            stabilityScore: 94,
        },
        {
            id: '6640aa01aa01aa01aa01aa03',
            deviceId: 'dev_19c0d4a77e02',
            product: 'smartAccess',
            firstSeen: iso(now.minus({ days: 2 })),
            lastSeen: iso(now.minus({ hours: 9 })),
            identityCount: 1,
            multiIdentity: false,
            vpn: false,
            hosting: true,
            tor: false,
            browser: 'Chrome',
            os: 'Android',
            asn: 'AS10620',
            ip: '190.27.•••.3',
            stabilityScore: 81,
        },
        {
            id: '6640aa01aa01aa01aa01aa04',
            deviceId: 'dev_55e2ab0194fd',
            product: 'smartAccess',
            firstSeen: iso(now.minus({ days: 40 })),
            lastSeen: iso(now.minus({ days: 1, hours: 3 })),
            identityCount: 2,
            multiIdentity: true,
            vpn: false,
            hosting: false,
            tor: false,
            browser: 'Edge',
            os: 'Windows',
            asn: 'AS13489',
            ip: '190.66.•••.21',
            stabilityScore: 77,
        },
    ],
});

export const sampleDeviceDetail = (id: string, now = DateTime.local()): DeviceDetail | null => {
    const row = sampleDeviceList(now).items.find((item) => item.id === id || item.deviceId === id);
    if (!row) return null;
    const multi = row.multiIdentity;
    return {
        ...row,
        ips: [
            {
                ip: row.ip || '—',
                asn: row.asn,
                vpn: row.vpn,
                hosting: row.hosting,
                tor: row.tor,
                verdict: row.vpn ? 'vpn' : row.hosting ? 'hosting' : null,
                lastSeen: row.lastSeen,
            },
        ],
        identities: multi
            ? [
                  { masked: 'm•••@correo.com', kind: 'login', at: row.lastSeen },
                  { masked: 'j•••@correo.com', kind: 'signup', at: row.firstSeen },
                  {
                      masked: 'a•••@correo.com',
                      kind: 'enrollment',
                      at: iso(now.minus({ days: 4 })),
                  },
              ].slice(0, row.identityCount)
            : [{ masked: 'c•••@correo.com', kind: 'login', at: row.lastSeen }],
        timeline: [
            {
                at: row.lastSeen || iso(now),
                type: 'login',
                label: null,
                ip: row.ip,
                product: 'smartAccess',
            },
            {
                at: iso(now.minus({ days: 3 })),
                type: 'identify',
                label: null,
                ip: row.ip,
                product: null,
            },
            {
                at: row.firstSeen || iso(now.minus({ days: 6 })),
                type: 'signup',
                label: null,
                ip: row.ip,
                product: null,
            },
        ],
    };
};

export const emptyDeviceStats = (): DeviceStats => ({
    enabled: true,
    uniqueDevices: 0,
    returningDevices: 0,
    multiIdentityDevices: 0,
    vpnShare: 0,
    hostingShare: 0,
    vpnOrHostingDevices: 0,
    vpnOrHostingShare: 0,
    newDevicesPerDay: [],
    topAsns: [],
    browsers: [],
    operatingSystems: [],
});
