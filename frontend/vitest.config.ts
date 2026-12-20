import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
    test: {
        globals: true,
        setupFiles: [path.resolve(__dirname, 'vitest.setup.ts')],
    },
    resolve: {
        alias: {
            app: path.resolve(__dirname, 'src/app'),
            environments: path.resolve(__dirname, 'src/environments'),
            '@fuse': path.resolve(__dirname, 'src/@fuse'),
        },
    },
});
