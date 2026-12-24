import { of, throwError } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { AppFeature, SmartBatchService } from './smart-batch.service';

const source = (code: string, price: number): AppFeature => ({ _id: code, code, name: code, price, smartCheckPrice: price });

const quote = (sources: Record<string, number>, unavailableCodes: string[] = []) => ({
    data: {
        sources: Object.entries(sources).map(([code, credits]) => ({ code, credits, listCredits: credits })),
        unavailableCodes,
    },
});

const serviceWith = (http: { get?: unknown; post: unknown }) => new SmartBatchService(http as never);

const valueOf = <T>(stream: { subscribe: (next: (value: T) => void) => unknown }): T => {
    let result: T | undefined;
    stream.subscribe((value) => (result = value));
    return result as T;
};

describe('SmartBatchService account prices', () => {
    it('puts the price this account is charged on every source', () => {
        const post = vi.fn(() => of(quote({ a: 0.25, b: 0.11 })));
        const get = vi.fn(() => of({ data: [source('a', 0.3), source('b', 0.2)] }));

        const response = valueOf(serviceWith({ get, post }).getAvailableFeatures('Colombia'));

        expect(post).toHaveBeenCalledWith(expect.stringContaining('/v2/smart-reports/quote'), { featureCodes: ['a', 'b'] });
        expect(response.data.map((item) => [item.price, item.smartCheckPrice])).toEqual([
            [0.25, 0.25],
            [0.11, 0.11],
        ]);
    });

    it('marks the sources this account can not run', () => {
        const post = vi.fn(() => of(quote({ a: 0.25 }, ['b'])));

        const result = valueOf(serviceWith({ post }).withAccountPrices([source('a', 0.3), source('b', 6)]));

        expect(result.map((item) => item.runnable)).toEqual([undefined, false]);
        expect(result[1].price).toBe(6);
    });

    it('keeps the catalog prices when the quote fails', () => {
        const post = vi.fn(() => throwError(() => new Error('404')));
        const features = [source('a', 0.3)];

        expect(valueOf(serviceWith({ post }).withAccountPrices(features))).toEqual(features);
    });

    it('splits long lists, because the server prices 150 sources at a time', () => {
        const post = vi.fn((_url: string, body: { featureCodes: string[] }) =>
            of(quote(Object.fromEntries(body.featureCodes.map((code) => [code, 0.5]))))
        );
        const features = Array.from({ length: 320 }, (_, index) => source(`s${index}`, 1));

        const result = valueOf(serviceWith({ post }).withAccountPrices(features));

        expect(post.mock.calls.map(([, body]) => body.featureCodes.length)).toEqual([150, 150, 20]);
        expect(result.every((item) => item.price === 0.5)).toBe(true);
    });

    it('prices the steps of a saved consultation, and leaves plain ids alone', () => {
        const post = vi.fn(() => of(quote({ a: 0.25 })));
        const get = vi.fn(() =>
            of({ data: { steps: [{ sequence: 1, appFeature: source('a', 0.3) }, { sequence: 2, appFeature: 'id_only' }] } })
        );

        const { data } = valueOf(serviceWith({ get, post }).getConfiguration('cfg'));

        expect((data.steps[0].appFeature as AppFeature).price).toBe(0.25);
        expect(data.steps[1].appFeature).toBe('id_only');
    });
});
