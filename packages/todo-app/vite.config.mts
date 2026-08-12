/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/packages/todo-app',
  server: {
    port: 4200,
    host: 'localhost',
  },
  preview: {
    port: 4200,
    host: 'localhost',
  },
  plugins: [react()],
  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [],
  // },
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
  test: {
    name: '@org/todo-app',
    watch: false,
    globals: true,
    environment: 'jsdom',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    setupFiles: ['./src/test-setup.ts'],
    // Persistent on-disk transform cache for user source (opt-in / beta in
    // vitest 4.x). Under our per-spec atomizer every invocation would
    // otherwise re-run Vite's transform pipeline over the whole shared dep
    // graph reachable from the spec. With this on, transformed modules are
    // stored under `node_modules/.experimental-vitest-cache/` keyed by
    // content + env + version + coverage state, and reused across
    // invocations. Beta caveat — the flag is called `experimental` for a
    // reason (may change / regress across vitest versions).
    experimental: { fsModuleCache: true },
    // Coverage is opt-in per-invocation: the `test-cov--<spec>` targets in
    // the nx-vitest-coverage plugin pass `--coverage --coverage.reporter=json
    // --coverage.reportsDirectory=<unique>`. What lives here is only the
    // shared shape (provider, include/exclude) that applies whenever coverage
    // is asked for.
    coverage: {
      provider: 'v8' as const,
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.{spec,test}.{ts,tsx}',
        'src/main.tsx',
        'src/test-setup.ts',
        'src/**/index.ts',
      ],
    },
  },
}));
