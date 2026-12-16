import { describe, expect, it } from 'vitest';
import type { DocumentLivenessResult } from '../smart-scan.types';
import {
    buildDefaultLivenessConfig,
    buildForensicPipelines,
    buildLivenessRequestPayload,
    countEnabledPipelines,
    humanizeQualityWarning,
    normalizeLivenessPercent,
    sanitizeLivenessForRawJson,
} from './document-liveness-forensics.util';

describe('document-liveness-forensics.util', () => {
    it('normalizes unit and percentage scores cleanly', () => {
        expect(normalizeLivenessPercent(0.96)).toBe(96);
        expect(normalizeLivenessPercent(96)).toBe(96);
        expect(normalizeLivenessPercent(1)).toBe(100);
        expect(normalizeLivenessPercent(0)).toBe(0);
        expect(normalizeLivenessPercent(null)).toBe(0);
    });

    it('builds all 4 forensic pipelines including legacy sreenReplayCalibration handling and threshold evaluation', () => {
        const liveness: DocumentLivenessResult = {
            isLive: false,
            aggregatedScore: 0.42,
            validateScreenReplay: true,
            validatePrintedCopy: true,
            validatePortraitSubstitution: false,
            validateDigitalManipulation: true,
            screenReplayProbability: 0.96,
            printedCopyProbability: 0.42,
            digitalManipulationProbability: 0.91,
            sreenReplayCalibration: 'HARD',
            printedCopyCalibration: 'REGULAR',
            digitalManipulationCalibration: 'SOFT',
            printedCopyWarnings: ['DOCUMENT_CROPPED'],
        };

        const pipelines = buildForensicPipelines(liveness);
        expect(pipelines).toHaveLength(4);

        const screen = pipelines.find((p) => p.key === 'screenReplay')!;
        expect(screen.enabled).toBe(true);
        expect(screen.probabilityPercent).toBe(96);
        expect(screen.thresholdPercent).toBe(70);
        expect(screen.passed).toBe(true);

        const printed = pipelines.find((p) => p.key === 'printedCopy')!;
        expect(printed.probabilityPercent).toBe(42);
        expect(printed.thresholdPercent).toBe(50);
        expect(printed.passed).toBe(false);
        expect(printed.warnings).toEqual(['DOCUMENT_CROPPED']);

        const portrait = pipelines.find((p) => p.key === 'portraitSubstitution')!;
        expect(portrait.enabled).toBe(false);
    });

    it('builds default config, counts enabled pipelines, and formats request payload cleanly', () => {
        const cfg = buildDefaultLivenessConfig(true);
        expect(countEnabledPipelines(cfg)).toBe(4);
        cfg.validatePortraitSubstitution = false;
        expect(countEnabledPipelines(cfg)).toBe(3);

        const payload = buildLivenessRequestPayload('https://cdn.verifik.co/id.jpg', cfg, '6af3b69271f829ef75cc579f');
        expect(payload).toMatchObject({
            image: 'https://cdn.verifik.co/id.jpg',
            documentValidationId: '6af3b69271f829ef75cc579f',
            saveImage: false,
            validateScreenReplay: true,
            validatePortraitSubstitution: false,
            screenReplayCalibration: 'REGULAR',
            includeForensicReport: true,
        });
    });

    it('prefers *Score over inverted legacy *Probability on demo/legacy records', () => {
        const pipelines = buildForensicPipelines({
            validateScreenReplay: true,
            validatePrintedCopy: true,
            validatePortraitSubstitution: false,
            validateDigitalManipulation: false,
            sreenReplayScore: 0.98,
            screenReplayProbability: 0.02,
            printedCopyScore: 0.06,
            printedCopyProbability: 0.94,
            sreenReplayCalibration: 'REGULAR',
            printedCopyCalibration: 'REGULAR',
        });

        expect(pipelines[0]).toMatchObject({ key: 'screenReplay', probabilityPercent: 98, passed: true });
        expect(pipelines[1]).toMatchObject({ key: 'printedCopy', probabilityPercent: 6, passed: false });
    });

    it('humanizes quality warning codes and strips internal provider fields from raw JSON', () => {
        expect(humanizeQualityWarning('DOCUMENT_CROPPED')).toBe('Document borders cropped');
        expect(humanizeQualityWarning('COLORLESS_DOCUMENT')).toBe('Grayscale / colorless capture');
        expect(humanizeQualityWarning('CUSTOM_FLAG')).toBe('Custom flag');

        const cleaned = sanitizeLivenessForRawJson({
            _id: '123',
            isLive: true,
            aggregatedScore: 0.96,
            ...({ provider: 'gemini', rawResponse: { internal: true } } as Record<string, unknown>),
        });
        expect(cleaned).not.toHaveProperty('provider');
        expect(cleaned).not.toHaveProperty('rawResponse');
        expect(cleaned).toHaveProperty('isLive', true);
    });
});
