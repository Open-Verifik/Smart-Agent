#!/usr/bin/env node
/**
 * Runs `ng build` and survives the build machine running out of memory.
 *
 * The production build peaks at several GB. On an 8 GB build machine the kernel
 * sometimes kills it (exit 137), and a plain rerun then succeeds. Instead of failing
 * the deployment, this script reruns the build, with fewer workers, up to two more times.
 *
 * Only a killed build is retried. A real compile error fails at once, exactly as before.
 *
 * Usage: node scripts/ng-build.mjs [ng build arguments]
 */
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const MAX_ATTEMPTS = 3;
const OUTPUT_TAIL_CHARS = 20_000;

/** Messages printed when the bundler's helper process was killed underneath the build. */
const KILLED_HELPER =
    /The service (was stopped|is no longer running)|write EPIPE|ERR_WORKER_OUT_OF_MEMORY/;
const HEAP_EXHAUSTED = /JavaScript heap out of memory/;

const ngBin = createRequire(import.meta.url).resolve('@angular/cli/bin/ng.js');
const ngArgs = process.argv.slice(2);

/** Settings for a rerun: one worker at a time, type checking on the main thread. */
const lowMemoryEnv = () => ({
    NG_BUILD_MAX_WORKERS: '1',
    NG_BUILD_PARALLEL_TS: '0',
});

const runOnce = (extraEnv) =>
    new Promise((resolve) => {
        const child = spawn(process.execPath, [ngBin, 'build', ...ngArgs], {
            env: { ...process.env, ...extraEnv },
            stdio: ['inherit', 'pipe', 'pipe'],
        });
        let tail = '';
        const keep = (chunk) => {
            tail = (tail + chunk.toString()).slice(-OUTPUT_TAIL_CHARS);
        };
        child.stdout.on('data', (chunk) => {
            keep(chunk);
            process.stdout.write(chunk);
        });
        child.stderr.on('data', (chunk) => {
            keep(chunk);
            process.stderr.write(chunk);
        });
        child.on('error', (error) => resolve({ code: 1, signal: null, tail: String(error) }));
        child.on('close', (code, signal) => resolve({ code, signal, tail }));
    });

export const wasKilledForMemory = ({ code, signal, tail }) =>
    signal === 'SIGKILL' ||
    code === 137 ||
    (code !== 0 && (KILLED_HELPER.test(tail) || HEAP_EXHAUSTED.test(tail)));

const main = async () => {
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        const result = await runOnce(attempt === 1 ? {} : lowMemoryEnv());
        if (result.code === 0) return 0;

        if (!wasKilledForMemory(result) || attempt === MAX_ATTEMPTS) {
            return result.code ?? 1;
        }

        console.warn(
            `\n[ng-build] The build was stopped for lack of memory (attempt ${attempt} of ${MAX_ATTEMPTS}). ` +
                'Running it again with fewer workers.\n'
        );
    }
    return 1;
};

if (import.meta.url === `file://${process.argv[1]}`) {
    main().then((code) => process.exit(code));
}
