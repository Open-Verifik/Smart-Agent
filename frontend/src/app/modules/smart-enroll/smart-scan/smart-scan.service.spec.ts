import { of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { SmartScanService } from './smart-scan.service';

const scan = (_id: string, documentCategory?: string) => ({ _id, documentCategory });

const setup = (data: unknown) => {
    const get = vi.fn((_url: string, _options: { params: Record<string, string | string[]> }) =>
        of({ data, total: 4 })
    );
    vi.stubGlobal('localStorage', { getItem: () => null });
    return { get, service: new SmartScanService({ get } as never) };
};

describe('scan list categories', () => {
    const rows = [
        scan('1', 'government_id'),
        scan('2', 'ID'),
        scan('3'),
        scan('4', 'tax_document'),
    ];

    it('shows personal scans saved under older category names or none', () => {
        const { get, service } = setup(rows);
        service.getScans().subscribe();

        const { params } = get.mock.calls[0][1];
        expect(params['in_documentCategory']).toBeUndefined();
        expect(params['notIn_documentCategory']).toContain('tax_document');
        expect(service.scans().map(({ _id }) => _id)).toEqual(['1', '2', '3']);
    });

    it('asks for business papers by their names', () => {
        const { get, service } = setup(rows);
        service.getScans(1, 10, undefined, 'business').subscribe();

        expect(get.mock.calls[0][1].params['in_documentCategory']).toContain('tax_document');
        expect(service.scans().map(({ _id }) => _id)).toEqual(['3', '4']);
    });

    it('includes the ID photos of sign-ups, but not in the business list', () => {
        const { get, service } = setup(rows);
        service.getScans().subscribe();
        service.getScanSummary().subscribe();
        service.getScans(1, 10, undefined, 'business').subscribe();

        const methods = get.mock.calls.map(([, { params }]) => params['in_validationMethod'].includes('OCR'));
        expect(methods).toEqual([true, true, false]);
    });

    it('counts the same scans as the list shows', () => {
        const { get, service } = setup({});
        service.getScanSummary().subscribe();

        expect(get.mock.calls[0][1].params['notIn_documentCategory']).toContain(
            'business_document'
        );
    });
});
