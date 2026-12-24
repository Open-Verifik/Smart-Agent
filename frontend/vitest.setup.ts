import { readFileSync } from 'node:fs';
import path from 'node:path';
import { setPostmanEndpointsIoSyncSource } from './src/app/modules/postman/postman-endpoints-io.store';

// The app downloads the endpoint catalog on demand. Tests read it from disk instead,
// and only when a test asks for it.
setPostmanEndpointsIoSyncSource(() =>
    JSON.parse(
        readFileSync(
            path.resolve(__dirname, 'src/app/modules/postman/postman-endpoints-io.json'),
            'utf8'
        )
    )
);

function createMemoryStorage(): Storage {
    const store = new Map<string, string>();
    return {
        get length() {
            return store.size;
        },
        clear() {
            store.clear();
        },
        getItem(key: string) {
            return store.has(key) ? store.get(key)! : null;
        },
        key(index: number) {
            return Array.from(store.keys())[index] ?? null;
        },
        removeItem(key: string) {
            store.delete(key);
        },
        setItem(key: string, value: string) {
            store.set(String(key), String(value));
        },
    };
}

function ensureStorage(name: 'localStorage' | 'sessionStorage'): void {
    let existing: unknown;
    try {
        existing = (globalThis as Record<string, unknown>)[name];
    } catch {
        existing = undefined;
    }

    if (
        existing &&
        typeof (existing as Storage).getItem === 'function' &&
        typeof (existing as Storage).setItem === 'function' &&
        typeof (existing as Storage).clear === 'function'
    ) {
        return;
    }

    const storage =
        typeof window !== 'undefined' &&
        window[name] &&
        typeof window[name].clear === 'function'
            ? window[name]
            : createMemoryStorage();

    Object.defineProperty(globalThis, name, {
        value: storage,
        configurable: true,
        writable: true,
    });
    if (typeof window !== 'undefined' && window !== (globalThis as unknown)) {
        Object.defineProperty(window, name, {
            value: storage,
            configurable: true,
            writable: true,
        });
    }
}

if (typeof window !== 'undefined') {
    ensureStorage('localStorage');
    ensureStorage('sessionStorage');
}
