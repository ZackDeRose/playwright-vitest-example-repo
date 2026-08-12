/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import * as path from 'path';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/packages/big-lib',
  plugins: [
    react(),
    dts({
      entryRoot: 'src',
      tsconfigPath: path.join(import.meta.dirname, 'tsconfig.lib.json'),
    }),
  ],
  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [],
  // },
  // Configuration for building your library.
  // See: https://vite.dev/guide/build.html#library-mode
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
    lib: {
      // Could also be a dictionary or array of multiple entry points.
      entry: 'src/index.ts',
      name: '@org/big-lib',
      fileName: 'index',
      // Change this to the formats you want to support.
      // Don't forget to update your package.json as well.
      formats: ['es' as const],
    },
    rolldownOptions: {
      // External packages that should not be bundled into your library.
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
  test: {
    name: '@org/big-lib',
    watch: false,
    globals: true,
    environment: 'jsdom',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    setupFiles: ['./src/test-setup.ts'],
    // See packages/todo-app/vite.config.mts — coverage flags are supplied
    // per-invocation by the nx-vitest-coverage plugin's `test-cov--<spec>`
    // targets. This block only shapes the run when `--coverage` is passed.
    coverage: {
      provider: 'v8' as const,
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.{spec,test}.{ts,tsx}',
        'src/test-setup.ts',
        // Barrels only re-export — no runtime code, excluding them keeps
        // the coverage denominator honest.
        'src/**/index.ts',
      ],
    },
    // Point the fs cache at a location INSIDE the project (rather than
    // `node_modules/.experimental-vitest-cache/` which Nx can't easily
    // capture) so a `test-cov--warm` task can declare it as an output
    // and Nx (Cloud) can share the pre-populated cache across agents.
    experimental: {
      fsModuleCache: process.env['VITEST_FS_CACHE'] !== '0',
      fsModuleCachePath: 'test-output/.vitest-cache',
    },
  },
}));
