import { describe, expect, it } from 'vitest';
import {
    asShare,
    asStability,
    classifyFailure,
    maskIdentityValue,
    normalizeDetail,
    normalizeList,
    normalizeStats,
    readEndpointSetting,
    readProjectSetting,
} from './device-intelligence.normalize';

const fallback = { page: 1, limit: 10 };

describe('device intelligence normalizers', () => {
    it('treats shares and stability scores as ratios or percents', () => {
        expect(asShare(0.18)).toBe(0.18);
        expect(asShare(18)).toBe(0.18);
        expect(asShare(-1)).toBeNull();
        expect(asStability(0.62)).toBe(62);
        expect(asStability(81)).toBe(81);
        expect(asStability(140)).toBe(100);
    });

    it('masks addresses and drops hashes', () => {
        expect(maskIdentityValue('maria@correo.com')).toBe('m•••@correo.com');
        expect(maskIdentityValue('+573001112233')).toBe('•••33');
        expect(maskIdentityValue('a'.repeat(64))).toBeNull();
        expect(maskIdentityValue('m•••@correo.com')).toBe('m•••@correo.com');
    });

    it('normalizes a wrapped, aliased device list', () => {
        const page = normalizeList(
            {
                data: [
                    {
                        _id: 'abc',
                        deviceId: 'dev_1',
                        firstSeen: '2026-11-01T00:00:00.000Z',
                        last_seen: '2026-12-01T00:00:00.000Z',
                        linkedIdentitiesCount: 2,
                        networkReason: 'vpn',
                        browser: 'Chrome',
                        os: 'Windows',
                        asn: 16509,
                        confidence: 0.91,
                    },
                ],
                total: 12,
                page: 2,
                perPage: 10,
                enabled: true,
            },
            fallback
        );

        expect(page.total).toBe(12);
        expect(page.page).toBe(2);
        expect(page.limit).toBe(10);
        expect(page.enabled).toBe(true);
        expect(page.items[0]).toMatchObject({
            id: 'abc',
            deviceId: 'dev_1',
            lastSeen: '2026-12-01T00:00:00.000Z',
            identityCount: 2,
            multiIdentity: true,
            vpn: true,
            browser: 'Chrome',
            os: 'Windows',
            asn: 'AS16509',
            stabilityScore: 91,
        });
    });

    it('builds a detail with masked identities, verdicts, and a newest-first timeline', () => {
        const detail = normalizeDetail({
            data: {
                deviceId: 'dev_9',
                firstSeen: '2026-11-01T00:00:00.000Z',
                lastSeen: '2026-12-01T00:00:00.000Z',
                stabilityScore: 0.77,
                ips: [{ ip: '18.204.0.14', asn: 16509, verdict: 'vpn' }, '181.49.0.8'],
                identities: [
                    { email: 'maria@correo.com', kind: 'login', at: '2026-12-01T00:00:00.000Z' },
                    { emailHash: 'a'.repeat(64), kind: 'signup', at: '2026-11-01T00:00:00.000Z' },
                ],
                events: [
                    { at: '2026-11-01T00:00:00.000Z', type: 'signup' },
                    { at: '2026-12-01T00:00:00.000Z', event: 'login', ip: '18.204.0.14' },
                ],
            },
        });

        expect(detail?.id).toBe('dev_9');
        expect(detail?.stabilityScore).toBe(77);
        expect(detail?.multiIdentity).toBe(true);
        expect(detail?.ips[0]).toMatchObject({ vpn: true, asn: 'AS16509' });
        expect(detail?.ips[1].vpn).toBe(false);
        expect(detail?.identities.map((identity) => identity.masked)).toEqual([
            'm•••@correo.com',
            '••••',
        ]);
        expect(detail?.timeline.map((event) => event.type)).toEqual(['login', 'signup']);
    });

    it('normalizes stats aliases, daily series, and share objects', () => {
        const stats = normalizeStats({
            data: {
                unique: 40,
                returning: 11,
                devicesWithMultipleIdentities: 4,
                vpn: { devices: 8, share: 0.2 },
                hostingShare: 10,
                perDay: [{ day: '2026-12-01', new: 3, returning: 1 }],
                topAsns: [{ asn: 'AS3816', organization: 'Columbus', count: 5 }],
                byBrowser: { Chrome: 30, Safari: 10 },
                os: [{ name: 'Windows', devices: 22 }],
            },
        });

        expect(stats.uniqueDevices).toBe(40);
        expect(stats.returningDevices).toBe(11);
        expect(stats.multiIdentityDevices).toBe(4);
        expect(stats.vpnShare).toBe(0.2);
        expect(stats.hostingShare).toBe(0.1);
        expect(stats.newDevicesPerDay).toEqual([
            { date: '2026-12-01', newDevices: 3, returningDevices: 1 },
        ]);
        expect(stats.topAsns[0]).toMatchObject({ asn: 'AS3816', name: 'Columbus', count: 5 });
        expect(stats.vpnOrHostingShare).toBe(0);
        expect(stats.browsers.map((row) => row.name)).toEqual(['Chrome', 'Safari']);
        expect(stats.operatingSystems).toEqual([{ name: 'Windows', count: 22 }]);
    });

    it('matches the dashboard payload from verifik-backend device-fingerprint-query', () => {
        const page = normalizeList(
            {
                data: [
                    {
                        deviceId: 'dev_' + 'a'.repeat(32),
                        project: '6640aa01aa01aa01aa01aa01',
                        product: 'smartAccess',
                        browser: 'Chrome',
                        os: 'Windows',
                        firstSeen: '2026-11-01T00:00:00.000Z',
                        lastSeen: '2026-12-01T00:00:00.000Z',
                        seenCount: 2,
                        confidence: 0.94,
                        stabilityScore: null,
                        linkedIdentitiesCount: 2,
                        multiIdentity: true,
                        network: {
                            vpn: true,
                            hosting: false,
                            tor: false,
                            reason: 'vpn',
                            asn: 16509,
                            org: 'Amazon',
                        },
                    },
                ],
                total: 1,
                page: 1,
                limit: 25,
                pages: 1,
            },
            fallback
        );
        expect(page.items[0]).toMatchObject({
            id: 'dev_' + 'a'.repeat(32),
            multiIdentity: true,
            identityCount: 2,
            vpn: true,
            asn: 'AS16509',
            stabilityScore: 94,
        });

        const detail = normalizeDetail({
            data: {
                ...page.items[0],
                deviceId: page.items[0].deviceId,
                stabilityScore: 0.8,
                ips: ['18.204.0.14'],
                asns: [{ asn: 16509, org: 'Amazon' }],
                identities: [
                    {
                        userId: 'user_1',
                        emailMasked: 'm•••@correo.com',
                        phoneMasked: null,
                        kind: 'login',
                        product: 'smartAccess',
                        at: '2026-12-01T00:00:00.000Z',
                    },
                ],
                events: [
                    {
                        at: '2026-12-01T00:00:00.000Z',
                        type: 'login',
                        product: 'smartAccess',
                        ip: '18.204.0.14',
                        asn: 16509,
                        vpn: true,
                        hosting: false,
                        tor: false,
                        reason: 'vpn',
                    },
                ],
            },
        });
        expect(detail?.identities[0].masked).toBe('m•••@correo.com');
        expect(detail?.timeline[0]).toMatchObject({ type: 'login', ip: '18.204.0.14' });
        expect(detail?.ips.some((ip) => ip.asn === 'AS16509' || ip.ip === '18.204.0.14')).toBe(
            true
        );

        const stats = normalizeStats({
            data: {
                uniqueDevices: 4,
                returningDevices: 1,
                multiIdentityDevices: 1,
                vpnOrHostingDevices: 2,
                vpnOrHostingShare: 0.5,
                newDevicesPerDay: [{ date: '2026-12-01', count: 3 }],
                topAsns: [{ asn: 3816, org: 'Columbus', count: 2 }],
                browsers: [{ name: 'Chrome', count: 3 }],
                operatingSystems: [{ name: 'Windows', count: 2 }],
            },
        });
        expect(stats.newDevicesPerDay).toEqual([
            { date: '2026-12-01', newDevices: 3, returningDevices: 0 },
        ]);
        expect(stats.vpnOrHostingShare).toBe(0.5);
        expect(stats.vpnShare).toBe(0);
        expect(stats.topAsns[0]).toMatchObject({ asn: 'AS3816', name: 'Columbus' });
    });

    it('reads a project flag and an endpoint setting, and classifies disabled vs missing routes', () => {
        expect(
            readProjectSetting({ data: { name: 'Norte', deviceFingerprintEnabled: false } })
        ).toMatchObject({
            supported: true,
            enabled: false,
            projectField: 'deviceFingerprintEnabled',
        });
        expect(
            readProjectSetting({ data: { deviceFingerprint: { enabled: true, mode: 'passive' } } })
        ).toMatchObject({
            supported: true,
            enabled: true,
            projectField: 'deviceFingerprint',
        });
        expect(readProjectSetting({ data: { name: 'Norte' } }).supported).toBe(false);
        expect(readEndpointSetting({ data: { enabled: true } })?.source).toBe('endpoint');
        expect(readEndpointSetting({ data: {} })).toBeNull();

        expect(classifyFailure(404, { code: 'device_fingerprint_disabled' }, 'list')).toBe(
            'disabled'
        );
        expect(
            classifyFailure(403, { message: 'device fingerprint is not enabled' }, 'stats')
        ).toBe('disabled');
        expect(classifyFailure(404, { message: 'Not Found' }, 'list')).toBe('unavailable');
        expect(classifyFailure(404, { message: 'Not Found' }, 'detail')).toBe('notFound');
        expect(classifyFailure(500, {}, 'list')).toBe('failed');
    });
});
