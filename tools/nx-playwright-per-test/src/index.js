// @ts-check
/**
 * Custom Nx plugin: one target per Playwright test.
 *
 * The official `@nx/playwright/plugin` splits by spec FILE — one target per
 * `.spec.ts` (e.g. `e2e-ci--src/add-todo.spec.ts`). This plugin goes finer:
 * one target per individual test call — e.g.
 *   `e2e-per-test--src/add-todo.spec.ts--adds-a-single-todo`
 *
 * That lets CI distribute at the individual-test grain and re-run only the
 * failing test instead of the whole file when a flake is retried.
 *
 * Test discovery is delegated to Playwright itself via
 *   npx playwright test --list --reporter=json
 * which is the canonical way to enumerate tests. That handles every syntactic
 * shape Playwright supports (nested describes, `test.each`, fixtures,
 * per-project variants, ignore/testMatch rules) without us re-implementing a
 * parser. Trade-off: it spawns a subprocess during graph construction. The
 * result is stable per (config file, spec files) and Nx caches plugin output
 * by input hash, so it isn't re-run on unrelated changes.
 *
 * We select individual tests with Playwright's `file:line` filter rather than
 * `--grep`, because `--grep` matches against a decorated string that includes
 * the project name and file path — making `^`/`$` anchors unreliable, whereas
 * `file:line` is an exact, position-based selector.
 *
 * Report merging: each per-test target sets `PLAYWRIGHT_BLOB_OUTPUT_FILE` to a
 * unique `<file>--<title>.zip`, so N independent runs deposit N blobs into a
 * shared `blob-report/` directory. The aggregate `--merge-reports` target
 * (using the `@nx/playwright:merge-reports` executor) stitches them into a
 * single set of reports — exactly the same pattern `@nx/playwright/plugin`
 * uses for its own per-spec atomizer.
 */

const { readdirSync } = require('node:fs');
const { spawnSync } = require('node:child_process');
const { dirname, join, relative, sep, basename } = require('node:path');
const { createNodesFromFiles } = require('@nx/devkit');

const configGlob = '**/playwright.config.{ts,mts,cts,js,mjs,cjs}';

/**
 * @param {string} configFilePath
 * @param {{targetNamePrefix?: string; blobReportDir?: string}} options
 * @param {{workspaceRoot: string}} context
 */
function createNodesInternal(configFilePath, options, context) {
  const prefix = options?.targetNamePrefix ?? 'e2e-per-test';
  const blobReportDir = options?.blobReportDir ?? 'blob-report';
  const mergeTargetName = `${prefix}--merge-reports`;
  const projectRoot = dirname(configFilePath);
  const absProjectRoot = join(context.workspaceRoot, projectRoot);

  // Only treat the directory as a project if it has package.json or project.json.
  const siblings = readdirSync(absProjectRoot);
  if (!siblings.includes('package.json') && !siblings.includes('project.json')) {
    return {};
  }

  const tests = listPlaywrightTests(absProjectRoot);
  if (tests.length === 0) return {};

  /** @type {Record<string, import('@nx/devkit').TargetConfiguration>} */
  const targets = {};
  /** @type {Array<{target: string; params: 'forward'}>} */
  const aggregateDeps = [];

  for (const test of tests) {
    const targetName = `${prefix}--${test.relFile}--${slug(test.fullTitle)}`;
    const blobName = `${slug(test.relFile)}--${slug(test.fullTitle)}.zip`;
    const blobPath = `${blobReportDir}/${blobName}`;
    targets[targetName] = {
      command: `playwright test ${test.relFile}:${test.line}`,
      options: {
        cwd: projectRoot,
        env: {
          // PLAYWRIGHT_BLOB_OUTPUT_FILE is a full path (dir + filename),
          // NOT just a filename — Playwright writes exactly here, ignoring
          // the blob reporter's `outputDir` in the config. So we prefix with
          // the shared blob-report dir; the merge-reports target then reads
          // every zip in that dir.
          PLAYWRIGHT_BLOB_OUTPUT_FILE: blobPath,
        },
      },
      cache: true,
      parallelism: false,
      inputs: [
        'default',
        '^production',
        { externalDependencies: ['@playwright/test'] },
      ],
      outputs: [
        `{projectRoot}/test-results/${slug(test.relFile)}-${slug(test.fullTitle)}`,
        `{projectRoot}/${blobPath}`,
      ],
      metadata: {
        technologies: ['playwright'],
        description: `Runs Playwright test "${test.fullTitle}" (${test.relFile}:${test.line})`,
      },
    };
    aggregateDeps.push({ target: targetName, params: 'forward' });
  }

  targets[prefix] = {
    executor: 'nx:noop',
    cache: true,
    dependsOn: aggregateDeps,
    metadata: {
      technologies: ['playwright'],
      description:
        'Aggregate target that fans out to one Nx target per Playwright test.',
    },
  };

  targets[mergeTargetName] = {
    executor: '@nx/playwright:merge-reports',
    cache: true,
    inputs: [
      'default',
      '^production',
      { externalDependencies: ['@playwright/test'] },
    ],
    outputs: [`{projectRoot}/playwright-report`],
    dependsOn: [{ target: prefix, params: 'forward' }],
    options: {
      config: basename(configFilePath),
      expectedSuites: tests.length,
    },
    metadata: {
      technologies: ['playwright'],
      description:
        'Merges per-test Playwright blob reports into a single unified report (html + list).',
    },
  };

  return {
    projects: {
      [projectRoot]: {
        targets,
        metadata: {
          targetGroups: {
            'E2E (per-test)': Object.keys(targets),
          },
        },
      },
    },
  };
}

const createNodesV2 = [
  configGlob,
  /**
   * @param {string[]} configFiles
   * @param {{targetNamePrefix?: string} | undefined} options
   * @param {{workspaceRoot: string}} context
   */
  async (configFiles, options, context) =>
    createNodesFromFiles(
      (configFile, opts, ctx) =>
        createNodesInternal(configFile, opts ?? {}, ctx),
      configFiles,
      options ?? {},
      context,
    ),
];

module.exports = { createNodesV2 };

// -------------------- helpers --------------------

/**
 * Ask Playwright itself for the list of tests and return one entry per test,
 * with the file relative to the project root and the 1-based line number.
 *
 * @param {string} absProjectRoot
 * @returns {Array<{relFile: string; line: number; fullTitle: string}>}
 */
function listPlaywrightTests(absProjectRoot) {
  const result = spawnSync(
    'npx',
    ['--no-install', 'playwright', 'test', '--list', '--reporter=json'],
    {
      cwd: absProjectRoot,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    },
  );

  if (!result.stdout) {
    throw new Error(
      `[nx-playwright-per-test] Failed to list Playwright tests in ${absProjectRoot}.\n` +
        `stderr: ${result.stderr?.trim() || '(empty)'}`,
    );
  }

  /** @type {{config: {rootDir: string}, suites: PwSuite[]}} */
  const report = JSON.parse(result.stdout);
  const rootDir = report.config?.rootDir ?? absProjectRoot;

  /** @type {Array<{relFile: string; line: number; fullTitle: string}>} */
  const out = [];
  walkSuites(report.suites ?? [], [], (spec, describeTitles) => {
    const absFile = join(rootDir, spec.file);
    const relFile = relative(absProjectRoot, absFile).split(sep).join('/');
    const fullTitle = [...describeTitles, spec.title].join(' > ');
    out.push({ relFile, line: spec.line, fullTitle });
  });
  return out;
}

/**
 * Walk Playwright's suite tree, invoking `onSpec` for each spec. The
 * top-level suites are file suites and their titles are the file name — we
 * skip those so `fullTitle` matches Playwright's own "describe > test" form.
 *
 * @typedef {{title: string; file: string; line: number; specs?: PwSpec[]; suites?: PwSuite[]}} PwSuite
 * @typedef {{title: string; file: string; line: number}} PwSpec
 *
 * @param {PwSuite[]} suites
 * @param {string[]} describeTitles
 * @param {(spec: PwSpec, describeTitles: string[]) => void} onSpec
 * @param {boolean} [isFileLevel]
 */
function walkSuites(suites, describeTitles, onSpec, isFileLevel = true) {
  for (const suite of suites) {
    const nextTitles = isFileLevel
      ? describeTitles
      : [...describeTitles, suite.title].filter(Boolean);
    for (const spec of suite.specs ?? []) {
      onSpec(spec, nextTitles);
    }
    if (suite.suites?.length) {
      walkSuites(suite.suites, nextTitles, onSpec, false);
    }
  }
}

/** @param {string} s */
function slug(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}
