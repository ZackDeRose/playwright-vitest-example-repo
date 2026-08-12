import { defineConfig, devices } from '@playwright/test';
import { workspaceRoot } from '@nx/devkit';

/**
 * The build-then-serve pattern.
 *
 * We deliberately do NOT use `nx serve todo-app` here. `nx serve` starts a Vite
 * dev server, which:
 *   - transforms modules on the fly (behavior differs from prod)
 *   - has no bundling / minification
 *   - is not what real users hit
 *
 * Instead, we depend on the `build` target (see project.json `implicitDependencies`
 * and target `dependsOn`) and serve the produced artifact with `vite preview`,
 * which serves the built `dist/` as a static site — matching production.
 */
const port = Number(process.env['E2E_PORT'] ?? 4300);
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: './src',
  fullyParallel: true,
  // The `blob` reporter is what makes report merging possible: each Playwright
  // run drops a `.zip` under `blob-report/` that can later be stitched with
  // `playwright merge-reports` (invoked by the `@nx/playwright:merge-reports`
  // executor). See the `e2e-ci--merge-reports` and
  // `e2e-per-test--merge-reports` targets on this project.
  reporter: [
    ['blob', { outputDir: 'blob-report' }],
    process.env['CI']
      ? ['html', { outputFolder: 'playwright-report', open: 'never' }]
      : ['list'],
  ],
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    // `vite preview` serves the built dist/ — we rely on the Nx target's
    // `dependsOn: ['@org/todo-app:build']` to guarantee it exists.
    command: `npx vite preview --port ${port} --strictPort`,
    cwd: `${workspaceRoot}/packages/todo-app`,
    url: baseURL,
    reuseExistingServer: !process.env['CI'],
    timeout: 60_000,
    stdout: 'pipe',
    stderr: 'pipe',
  },
});
