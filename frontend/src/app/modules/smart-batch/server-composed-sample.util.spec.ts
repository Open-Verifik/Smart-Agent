import { describe, expect, it } from 'vitest';
import { withoutBrowserVehicleReport } from './server-composed-sample.util';

describe('withoutBrowserVehicleReport', () => {
    const steps = [
        { sequence: 1, featureCode: 'colombia_api_vehicle_complete_by_plate' },
        { sequence: 2, featureCode: 'colombia_api_vehicle_fines_bogota' },
    ];
    const results = { 1: { plate: 'ABC123' }, 2: { fines: [{ id: '1' }] } };
    const browserReport = { meta: {}, summary: {}, blocks: {} };

    it('lets the server build the vehicle report, and keeps the answers', () => {
        const sample = { steps, results, errors: [], report: browserReport };
        expect(withoutBrowserVehicleReport(sample)).toEqual({ steps, results, errors: [] });
        expect(sample.report).toBe(browserReport);
    });

    it('does the same when the sources come as app features, or only failed', () => {
        const sample = {
            steps: [{ sequence: 1, appFeature: { code: 'colombia_api_runt_vehicle_by_plate_only' } }],
            results: {},
            errors: [{ step: 1, message: 'timeout', code: 'Conflict' }],
            report: browserReport,
        };
        expect(withoutBrowserVehicleReport(sample)).not.toHaveProperty('report');
    });

    it('keeps a report the server built, and one it could not build again', () => {
        const fromServer = { steps, results, report: { ...browserReport, reportType: 'colombia_vehicle' } };
        const withoutAnswers = { steps, results: {}, report: browserReport };
        const withoutSteps = { results, report: browserReport };
        const person = { steps: [{ sequence: 1, featureCode: 'colombia_pep_lookup' }], results, report: browserReport };
        for (const sample of [fromServer, withoutAnswers, withoutSteps, person]) {
            expect(withoutBrowserVehicleReport(sample)).toBe(sample);
        }
    });
});
