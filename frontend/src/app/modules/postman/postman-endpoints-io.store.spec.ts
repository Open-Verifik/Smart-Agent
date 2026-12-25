import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { firstValueFrom, of } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    afterPostmanEndpointsIo,
    isPostmanEndpointsIoLoaded,
    loadPostmanEndpointsIo,
    postmanEndpointsIo,
    setPostmanEndpointsIo,
    setPostmanEndpointsIoSyncSource,
} from './postman-endpoints-io.store';

const APP_ROOT = path.resolve(__dirname, '../..');

const sourceFiles = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) return sourceFiles(full);
        return entry.name.endsWith('.ts') && !entry.name.endsWith('.spec.ts') ? [full] : [];
    });

describe('postman-endpoints-io.store', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
        setPostmanEndpointsIo(null);
        setPostmanEndpointsIoSyncSource(null);
    });

    it('is empty until the catalog is loaded', () => {
        setPostmanEndpointsIoSyncSource(null);
        setPostmanEndpointsIo(null);

        expect(isPostmanEndpointsIoLoaded()).toBe(false);
        expect(postmanEndpointsIo().endpoints).toEqual([]);
    });

    it('downloads the catalog once and then serves it synchronously', async () => {
        setPostmanEndpointsIoSyncSource(null);
        setPostmanEndpointsIo(null);
        const fetchMock = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({ endpoints: [{ code: 'a' }] }),
        });
        vi.stubGlobal('fetch', fetchMock);

        const [first, second] = await Promise.all([
            loadPostmanEndpointsIo(),
            loadPostmanEndpointsIo(),
        ]);
        await loadPostmanEndpointsIo();

        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(String(fetchMock.mock.calls[0][0])).toMatch(/\/data\/postman-endpoints-io\.json$/);
        expect(first).toBe(second);
        expect(postmanEndpointsIo().endpoints).toEqual([{ code: 'a' }]);
    });

    it('resolves empty on a failed download and retries on the next call', async () => {
        setPostmanEndpointsIoSyncSource(null);
        setPostmanEndpointsIo(null);
        vi.spyOn(console, 'error').mockImplementation(() => undefined);
        const fetchMock = vi
            .fn()
            .mockResolvedValueOnce({ ok: false, status: 503 })
            .mockResolvedValueOnce({ ok: true, json: async () => [{ code: 'b' }] });
        vi.stubGlobal('fetch', fetchMock);

        expect((await loadPostmanEndpointsIo()).endpoints).toEqual([]);
        expect(isPostmanEndpointsIoLoaded()).toBe(false);

        expect((await loadPostmanEndpointsIo()).endpoints).toEqual([{ code: 'b' }]);
        expect(fetchMock).toHaveBeenCalledTimes(2);
    });

    it('holds a stream until the catalog is in memory, then passes values through at once', async () => {
        setPostmanEndpointsIoSyncSource(null);
        setPostmanEndpointsIo(null);
        vi.stubGlobal(
            'fetch',
            vi
                .fn()
                .mockResolvedValue({ ok: true, json: async () => ({ endpoints: [{ code: 'c' }] }) })
        );

        const seen = await firstValueFrom(of('row').pipe(afterPostmanEndpointsIo())).then(
            (value) => [value, postmanEndpointsIo().endpoints.length]
        );
        expect(seen).toEqual(['row', 1]);

        let sync: string | null = null;
        of('again')
            .pipe(afterPostmanEndpointsIo())
            .subscribe((value) => (sync = value));
        expect(sync).toBe('again');
    });

    it('is never imported as a module by application code', () => {
        const offenders = sourceFiles(APP_ROOT).filter((file) =>
            /from\s+['"][^'"]*postman-endpoints-io\.json['"]|import\(\s*['"][^'"]*postman-endpoints-io\.json['"]/.test(
                readFileSync(file, 'utf8')
            )
        );

        expect(offenders.map((file) => path.relative(APP_ROOT, file))).toEqual([]);
    });
});
