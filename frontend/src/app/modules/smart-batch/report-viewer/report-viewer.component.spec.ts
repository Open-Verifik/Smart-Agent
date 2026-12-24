import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { ReportViewerComponent } from './report-viewer.component';

describe('ReportViewerComponent preview data', () => {
    it('keeps the date of the check and the sources without a result', () => {
        const row = {
            rowIndex: 0,
            inputData: { documentNumber: '1' },
            results: {},
            errors: [{ step: 1, message: 'Record not found.', code: 'NotFound' }],
            processedAt: '2026-12-18T10:00:00.000Z',
        };
        const viewer = { previewDataForCurrentPage: () => row, batch: () => null, _batchStepsForSample: () => [] };

        const sample = ReportViewerComponent.prototype['_sampleDataForCurrentRow'].call(viewer);

        expect(sample).toMatchObject({ errors: row.errors, processedAt: row.processedAt });
    });
});
