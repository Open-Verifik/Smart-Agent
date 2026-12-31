import { describe, expect, it } from 'vitest';
import { FleetAsset } from '../smart-fleet.service';
import { dispatchStatusOf } from './fleet-readiness.util';

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2027, 0, 15, 12);
const inDays = (days: number) => new Date(NOW + days * DAY).toISOString();
const statusOf = (lastKnownState: unknown, extra: object = {}) =>
    dispatchStatusOf({ type: 'vehicle', lastKnownState, ...extra } as FleetAsset, NOW);

const checkedAt = inDays(-1);
const soat = { expiresAt: inDays(200), status: 'VIGENTE' };

describe('dispatchStatusOf', () => {
    it.each([
        ['nothing checked', {}, 'unchecked'],
        ['fines checked but SOAT never answered', { comparendos: { count: 0, checkedAt } }, 'unchecked'],
        ['no SOAT on file', { soat: { expiresAt: null, status: null, checkedAt } }, 'unchecked'],
        ['valid RTM but no SOAT', { rtm: { expiresAt: inDays(200), status: 'APROBADA' } }, 'unchecked'],
        ['valid SOAT and no RTM on file', { soat }, 'compliant'],
        ['valid SOAT and open fines', { soat, comparendos: { count: 10 } }, 'expiring'],
        ['SOAT ending within 30 days', { soat: { expiresAt: inDays(30) } }, 'expiring'],
        ['expired SOAT', { soat: { expiresAt: inDays(-1), status: 'VIGENTE' } }, 'grounded'],
    ])('%s', (_name, state, expected) => {
        expect(statusOf(state)).toBe(expected);
    });

    it('needs a valid license for drivers', () => {
        const driver = { type: 'driver' };

        expect(statusOf({ driver_fines: { count: 0, checkedAt } }, driver)).toBe('unchecked');
        expect(statusOf({ driver_license: { status: 'SUSPENDIDA' } }, driver)).toBe('grounded');
        expect(statusOf({ driver_license: { status: 'ACTIVA' } }, driver)).toBe('compliant');
    });

    it('puts an open critical alert above valid documents', () => {
        expect(statusOf({ soat }, { alertCounts: { critical: 1 } })).toBe('grounded');
    });
});
