import { describe, expect, it } from 'vitest';
import type { AppRegistrationRow } from '../smart-enroll-projects.types';
import { buildRecordsCsv, buildRecordsCsvFilename, sanitizeCsvCell } from './project-records-export.util';

describe('project-records-export.util', () => {
    it('neutralizes spreadsheet formula injection and applies RFC-4180 quoting', () => {
        expect(sanitizeCsvCell('=CMD("calc")')).toBe(`"'=CMD(""calc"")"`);
        expect(sanitizeCsvCell('+57 3001234567')).toBe("'+57 3001234567");
        expect(sanitizeCsvCell('-1+2')).toBe("'-1+2");
        expect(sanitizeCsvCell('@SUM(A1:A2)')).toBe("'@SUM(A1:A2)");
        expect(sanitizeCsvCell('Camila, Vargas')).toBe('"Camila, Vargas"');
        expect(sanitizeCsvCell('Line 1\nLine 2')).toBe('"Line 1\nLine 2"');
        expect(sanitizeCsvCell(null)).toBe('');
    });

    it('builds UTF-8 BOM CSV with full enrollment telemetry and signal codes', () => {
        const rows: AppRegistrationRow[] = [
            {
                _id: 'rec_001',
                name: 'Camila Vargas',
                emailValidation: { email: 'camila@demo.verifik.co', status: 'validated' },
                phoneValidation: { countryCode: '+57', phone: '3002100004' },
                informationValidation: { documentType: 'CC', documentNumber: '1015883940', country: 'Colombia' },
                status: 'COMPLETED',
                currentStep: 'end',
                biometricValidation: { status: 'validated', livenessScore: 0.99 },
                compareFaceVerification: { result: { score: 0.97, passed: true } },
                zelfKey: { issued: true },
                createdAt: '2026-12-15T18:05:00.000Z',
                notes: 'Verified driver',
            },
            {
                _id: 'rec_002',
                name: 'Diego Castro',
                emailValidation: { email: 'diego@demo.verifik.co', status: 'validated' },
                status: 'FAILED',
                currentStep: 'liveness',
                biometricValidation: { status: 'failed', livenessScore: 0.42 },
                compareFaceVerification: { result: { score: 0.41, passed: false } },
                redFlags: 2,
                createdAt: '2026-12-15T12:08:00.000Z',
            },
        ];

        const csv = buildRecordsCsv(rows);
        expect(csv.startsWith('\uFEFFRecord ID,Name,Email,Phone')).toBe(true);
        const lines = csv.replace(/^\uFEFF/, '').trim().split('\r\n');
        expect(lines).toHaveLength(3);
        expect(lines[1]).toContain('rec_001,Camila Vargas,camila@demo.verifik.co');
        expect(lines[1]).toContain("'+57 3002100004");
        expect(lines[1]).toContain('CC,1015883940,Colombia,COMPLETED,end,100%,Passed,97%,Yes');
        expect(lines[2]).toContain('face_mismatch; low_liveness; red_flags');
    });

    it('creates clean ASCII slugified CSV filenames', () => {
        expect(buildRecordsCsvFilename('Verifik Demo — Driver KYC & HumanID', '2026-12-15T18:00:00Z')).toBe(
            'verifik-demo-driver-kyc-humanid-records-2026-12-15.csv'
        );
        expect(buildRecordsCsvFilename(null, '2026-12-15T18:00:00Z')).toBe('smart-enroll-records-2026-12-15.csv');
    });
});
