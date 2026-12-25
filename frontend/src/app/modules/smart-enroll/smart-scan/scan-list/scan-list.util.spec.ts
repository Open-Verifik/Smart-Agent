import { describe, expect, it } from 'vitest';
import type { DocumentValidation } from '../smart-scan.types';
import {
    buildCountryFilterOptions,
    computeScanChecks,
    extractScanSignals,
    normalizeCountryLabel,
    resolveScanHeadline,
    resolveScanStatusTone,
    summarizeScanMetrics,
} from './scan-list.util';

describe('scan-list.util', () => {
    it('normalizes ISO country codes and groups duplicate raw labels cleanly', () => {
        expect(normalizeCountryLabel('CO')).toBe('Colombia');
        expect(normalizeCountryLabel('Colombia')).toBe('Colombia');
        expect(normalizeCountryLabel('united_states')).toBe('United States');
        expect(normalizeCountryLabel('US')).toBe('United States');

        const options = buildCountryFilterOptions(['CO', 'Colombia', 'MX', 'Mexico']);
        expect(options).toEqual([
            { label: 'Colombia', rawValues: ['CO', 'Colombia'] },
            { label: 'Mexico', rawValues: ['MX', 'Mexico'] },
        ]);
    });

    it('keeps all status tones monochrome/rose without flat amber or yellow backgrounds', () => {
        const statuses = ['ACTIVE', 'ACTIVE_BUT_UNVERIFIED', 'ASSESSING', 'NEEDS_MANUAL_VERIFICATION', 'FAILED', 'NOT_FOUND', 'EXPIRED'];
        for (const st of statuses) {
            const tone = resolveScanStatusTone(st);
            expect(tone.pillClass).not.toMatch(/amber|yellow/i);
            expect(tone.dotClass).not.toMatch(/amber|yellow/i);
        }
    });

    it('computes 3-stage verification checks and extracts spoof/review signals', () => {
        const spoofScan: DocumentValidation = {
            _id: '6af3b69271f829ef75cc579f',
            documentType: 'CC',
            documentNumber: '1020729123',
            country: 'CO',
            status: 'FAILED',
            validationMethod: 'SCAN_AGENT',
            OCRExtraction: { firstName: 'Edison', lastName: 'Jimenez' },
            documentLiveness: {
                isLive: false,
                aggregatedScore: 0.24,
                forensicAnalysis: { recommendation: 'REJECT', summary: 'Screen moire detected.' },
            },
            smartCheck: { status: 'failed' },
        };

        const checks = computeScanChecks(spoofScan);
        expect(checks.ocrFieldCount).toBe(2);
        expect(checks.liveness?.isLive).toBe(false);
        expect(checks.liveness?.score).toBe(24);
        expect(checks.stages.map((s) => s.state)).toEqual(['passed', 'failed', 'failed']);

        const signals = extractScanSignals(spoofScan, checks);
        expect(signals.map((s) => s.code)).toEqual(['spoof_detected', 'registry_failed']);
    });

    it('says why a scan failed when the reason is known', () => {
        const failed = (extra: Partial<DocumentValidation>) =>
            extractScanSignals({ _id: '1', documentType: 'CC', status: 'FAILED', ...extra } as DocumentValidation).map((s) => s.labelKey);

        expect(failed({ failedReason: '409:document_sides_mismatch' })).toEqual([
            'smartScan.list.failedReason.document_sides_mismatch',
        ]);
        expect(failed({ failedReason: 'connect ECONNREFUSED 10.0.0.1' })).toEqual(['smartScan.list.signalScanFailed']);
        expect(failed({})).toEqual(['smartScan.list.signalScanFailed']);
        expect(failed({ status: 'ACTIVE', failedReason: 'document_sides_mismatch' })).toEqual([]);
    });

    it('does not repeat a failed document liveness check', () => {
        const signals = extractScanSignals({
            _id: '1',
            documentType: 'CC',
            status: 'FAILED',
            failedReason: 'document_liveness_failed',
            documentLiveness: { _id: 'l1', isLive: false },
        } as unknown as DocumentValidation);

        expect(signals.map((s) => s.code)).toEqual(['spoof_detected']);
    });

    it('handles masked names and missing OCR gracefully in resolveScanHeadline', () => {
        const masked: DocumentValidation = {
            _id: '6af3b69271f829ef75cc579a',
            documentType: 'DRCC',
            documentNumber: '1023942104|UHUMX5OW',
            status: 'ASSESSING',
            validationMethod: 'SCAN_AGENT',
            OCRExtraction: { fullName: '******* ********* *****' },
        };
        expect(resolveScanHeadline(masked)).toEqual({
            primary: '******* ********* *****',
            secondary: '1023942104|UHUMX5OW',
            isMasked: true,
        });
    });

    it('summarizes backend summary facets and fallback list metrics accurately', () => {
        const fromBackend = summarizeScanMetrics({
            total: 20,
            byStatus: { ACTIVE: 12, ACTIVE_BUT_UNVERIFIED: 2, ASSESSING: 3, NEEDS_MANUAL_VERIFICATION: 1, FAILED: 2 },
            liveness: { checked: 8, live: 7, spoof: 1 },
            documentTypes: ['CC', 'PP'],
            countries: ['CO', 'Colombia'],
        });

        expect(fromBackend.total).toBe(20);
        expect(fromBackend.active).toBe(14);
        expect(fromBackend.inReviewOrAssessing).toBe(4);
        expect(fromBackend.failed).toBe(2);
        expect(fromBackend.activeRatePercent).toBe(70);
        expect(fromBackend.livenessChecked).toBe(8);
        expect(fromBackend.tabCounts.ACTIVE).toBe(14);
    });
});
