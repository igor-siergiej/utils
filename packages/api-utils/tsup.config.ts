import { defineConfig } from 'tsup';

export default defineConfig({
    entry: ['src/index.ts', 'src/hono/index.ts'],
    format: ['esm', 'cjs'],
    dts: false,
    sourcemap: true,
    clean: true,
    target: 'node22',
    outDir: 'build',
});
