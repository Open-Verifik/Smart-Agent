import { from, Observable, of } from 'rxjs';
import { concatMap, map } from 'rxjs/operators';

/**
 * Static endpoint catalog (`postman-endpoints-io.json`, about 15 MB).
 *
 * The file is served as a static asset (`angular.json` copies it to `data/`) and fetched
 * the first time a screen needs it. It must NOT be imported from application code:
 * importing it puts 11 MB of JavaScript into every page that touches the catalog and
 * costs the production build more than 1 GB of memory.
 *
 * Read it with `postmanEndpointsIo()` after `loadPostmanEndpointsIo()` has resolved, or
 * pipe a request through `afterPostmanEndpointsIo()`.
 */
export interface PostmanEndpointsIo {
    endpoints: any[];
    [key: string]: unknown;
}

/** Path of the catalog in the build output, relative to the document base. */
export const POSTMAN_ENDPOINTS_IO_PATH = 'data/postman-endpoints-io.json';

const EMPTY: PostmanEndpointsIo = { endpoints: [] };

let catalog: PostmanEndpointsIo | null = null;
let inflight: Promise<PostmanEndpointsIo> | null = null;
let syncSource: (() => unknown) | null = null;

const normalize = (raw: unknown): PostmanEndpointsIo => {
    if (Array.isArray(raw)) return { endpoints: raw };
    if (raw && typeof raw === 'object') {
        const endpoints = (raw as { endpoints?: unknown }).endpoints;
        return { ...(raw as object), endpoints: Array.isArray(endpoints) ? endpoints : [] };
    }
    return EMPTY;
};

const catalogUrl = (): string =>
    typeof document === 'undefined'
        ? `/${POSTMAN_ENDPOINTS_IO_PATH}`
        : new URL(POSTMAN_ENDPOINTS_IO_PATH, document.baseURI).toString();

const resolveSync = (): PostmanEndpointsIo | null => {
    if (!catalog && syncSource) {
        catalog = normalize(syncSource());
    }
    return catalog;
};

/** True once the catalog is in memory. */
export const isPostmanEndpointsIoLoaded = (): boolean => resolveSync() !== null;

/**
 * The catalog, or an empty one while it is still loading (or failed to load).
 * Callers that need the real data must wait for `loadPostmanEndpointsIo()` first.
 */
export const postmanEndpointsIo = (): PostmanEndpointsIo => resolveSync() ?? EMPTY;

/**
 * Fetches the catalog once. Never rejects: on a failed download it resolves with an empty
 * catalog, so live API data still renders, and the next call tries again.
 */
export const loadPostmanEndpointsIo = (): Promise<PostmanEndpointsIo> => {
    const ready = resolveSync();
    if (ready) return Promise.resolve(ready);

    inflight ??= fetch(catalogUrl())
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response.json();
        })
        .then((raw) => {
            catalog = normalize(raw);
            return catalog;
        })
        .catch((error) => {
            console.error('Failed to load the endpoint catalog', error);
            return EMPTY;
        })
        .finally(() => {
            inflight = null;
        });

    return inflight;
};

/**
 * Holds each value until the catalog is in memory. When it already is, values pass
 * through synchronously, so nothing changes for code that runs after the first load.
 */
export const afterPostmanEndpointsIo =
    <T>() =>
    (source: Observable<T>): Observable<T> =>
        source.pipe(
            concatMap((value) =>
                isPostmanEndpointsIoLoaded()
                    ? of(value)
                    : from(loadPostmanEndpointsIo()).pipe(map(() => value))
            )
        );

/** Puts a catalog in memory directly. For tests and tools. */
export const setPostmanEndpointsIo = (raw: unknown): void => {
    catalog = raw == null ? null : normalize(raw);
};

/**
 * Registers a synchronous reader used the first time the catalog is asked for.
 * The unit tests use it to read the JSON file from disk only when a test needs it.
 */
export const setPostmanEndpointsIoSyncSource = (source: (() => unknown) | null): void => {
    syncSource = source;
};
