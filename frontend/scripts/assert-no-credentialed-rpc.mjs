#!/usr/bin/env node
/**
 * Fail the frontend build when a credential-bearing RPC provider URL or PEM
 * block appears in client source or emitted assets.
 *
 * Public, keyless endpoints such as https://api.avax.network/ext/bc/C/rpc are allowed.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const frontendRoot = join(__dirname, '..');

const SCAN_EXTENSIONS = new Set([
    '.js',
    '.mjs',
    '.cjs',
    '.ts',
    '.html',
    '.json',
    '.css',
    '.map',
    '.txt',
]);

const CREDENTIALED_RPC_PATTERNS = [
    {
        id: 'quiknode',
        regex: /https?:\/\/[a-z0-9.-]*quiknode\.pro\/[A-Za-z0-9_-]{8,}/i,
    },
    {
        id: 'infura',
        regex: /https?:\/\/[a-z0-9.-]*infura\.io\/v3\/[A-Za-z0-9_-]{8,}/i,
    },
    {
        id: 'alchemy',
        regex: /https?:\/\/[a-z0-9.-]*alchemy\.com\/v2\/[A-Za-z0-9_-]{8,}/i,
    },
    {
        id: 'pem',
        regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    },
];

const SKIP_DIR_NAMES = new Set(['node_modules', '.git', 'coverage']);

export function findCredentialedRpcHits(text, filePath = '') {
    const hits = [];
    if (typeof text !== 'string' || !text) return hits;
    for (const pattern of CREDENTIALED_RPC_PATTERNS) {
        if (pattern.regex.test(text)) {
            hits.push({ filePath, pattern: pattern.id });
        }
    }
    return hits;
}

function walk(dir, files = []) {
    let entries;
    try {
        entries = readdirSync(dir);
    } catch {
        return files;
    }
    for (const name of entries) {
        if (SKIP_DIR_NAMES.has(name)) continue;
        const full = join(dir, name);
        let stat;
        try {
            stat = statSync(full);
        } catch {
            continue;
        }
        if (stat.isDirectory()) {
            walk(full, files);
            continue;
        }
        if (!SCAN_EXTENSIONS.has(extname(name).toLowerCase())) continue;
        if (name.endsWith('.spec.ts') || name.endsWith('.spec.js')) continue;
        files.push(full);
    }
    return files;
}

export function scanPaths(roots) {
    const hits = [];
    for (const root of roots) {
        for (const file of walk(root)) {
            let text;
            try {
                text = readFileSync(file, 'utf8');
            } catch {
                continue;
            }
            hits.push(...findCredentialedRpcHits(text, relative(frontendRoot, file)));
        }
    }
    return hits;
}

function defaultRoots() {
    const args = new Set(process.argv.slice(2));
    if (args.has('--dist')) return [join(frontendRoot, 'dist')];
    if (args.has('--src')) return [join(frontendRoot, 'src')];
    const roots = [join(frontendRoot, 'src')];
    const dist = join(frontendRoot, 'dist');
    try {
        if (statSync(dist).isDirectory()) roots.push(dist);
    } catch {
        // dist is absent until a production build runs
    }
    return roots;
}

const isDirectRun = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];

if (isDirectRun) {
    const hits = scanPaths(defaultRoots());
    if (hits.length) {
        console.error('Credentialed RPC provider material found in frontend sources or build output:');
        for (const hit of hits) {
            console.error(`  - ${hit.filePath} (${hit.pattern})`);
        }
        process.exit(1);
    }
    console.log('assert-no-credentialed-rpc: no credentialed RPC URLs or PEM blocks found');
}
