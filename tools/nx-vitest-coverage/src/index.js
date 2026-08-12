// @ts-check
/**
 * Custom Nx plugin: per-project vitest coverage atomizer + stitcher.
 *
 * The official `@nx/vitest/plugin` atomizes vitest into `test-ci--<spec>`
 * targets but has no notion of coverage. Enabling coverage globally in
 * `vite.config.mts` doesn't work because every atomized run writes to the
 * same `reportsDirectory` and clobbers the previous one — the "last spec to
 * finish" wins.
 *
 * This plugin fixes that at the project level. For every project with a
 * vite/vitest config that defines a `test` block, it emits:
 *
 *   test-cov--<spec>       — one per spec file. Runs vitest with an EXPLICIT
 *                            `--coverage.reportsDirectory` pointing at a
 *                            unique per-target directory. No process.argv
 *                            sniffing, no clobbering.
 *   test-cov--merge        — reads every per-spec `coverage-final.json` from
 *                            this project and merges them via
 *                            `istanbul-lib-coverage`. Emits html + lcov +
 *                            json + text-summary into
 *                            `test-output/coverage/_merged/`.
 *   test-cov               — nx:noop aggregate. `dependsOn: test-cov--merge`,
 *                            so `nx run <project>:test-cov` transitively runs
 *                            every per-spec target and then stitches.
 *
 * Spec discovery uses vitest's own `createVitest` + `getRelevantTest-
 * Specifications`, so include/exclude in the vitest config is respected
 * — same approach `@nx/vitest` uses internally.
 */

const { readdirSync } = require('node:fs');
const { dirname, join, relative, resolve } = require('node:path');
const { createNodesFromFiles } = require('@nx/devkit');

const configGlob = '**/{vite,vitest}.config.{ts,mts,cts,js,mjs,cjs}';
const mergeScriptPath = resolve(__dirname, 'merge.js');

/**
 * @param {string} configFilePath
 * @param {{targetNamePrefix?: string; coverageDirName?: string; cacheDirName?: string; warmSpecPattern?: string}} options
 * @param {{workspaceRoot: string}} context
 */
async function createNodesInternal(configFilePath, options, context) {
  const prefix = options?.targetNamePrefix ?? 'test-cov';
  const coverageDirName = options?.coverageDirName ?? 'test-output/coverage';
  const cacheDirName = options?.cacheDirName ?? 'test-output/.vitest-cache';
  const warmSpecRegex = new RegExp(
    options?.warmSpecPattern ?? '(^|/)warm-cache\\.spec\\.[cm]?[jt]sx?$',
  );
  const mergeTargetName = `${prefix}--merge`;
  const warmTargetName = `${prefix}--warm`;

  const projectRoot = dirname(configFilePath);
  const absProjectRoot = join(context.workspaceRoot, projectRoot);

  // Only treat the directory as a project if it has package.json or project.json.
  const siblings = readdirSync(absProjectRoot);
  if (!siblings.includes('package.json') && !siblings.includes('project.json')) {
    return {};
  }

  const allSpecs = await listVitestSpecs(absProjectRoot);
  if (allSpecs.length === 0) return {};

  // Partition into warm specs (excluded from per-spec atomizer) and normal specs.
  const warmSpecs = allSpecs.filter((s) => warmSpecRegex.test(s));
  const specs = allSpecs.filter((s) => !warmSpecRegex.test(s));

  const mergeScriptRelative = relative(absProjectRoot, mergeScriptPath).replace(
    /\\/g,
    '/',
  );

  /** @type {Record<string, import('@nx/devkit').TargetConfiguration>} */
  const targets = {};
  /** @type {Array<{target: string; params: 'forward'}>} */
  const perSpecDeps = [];

  // Warm target — runs vitest against the warm spec(s), whose only job is
  // to import the barrel and thus trigger transform of every reachable
  // user module. Declaring the fs cache dir as an Nx `outputs` entry means
  // Nx (Cloud) captures the populated cache and can restore it on other
  // agents, so the second, third, Nth agent to start per-spec work never
  // pays the cold-cache cost.
  if (warmSpecs.length > 0) {
    targets[warmTargetName] = {
      command: `vitest run ${warmSpecs.join(' ')}`,
      options: { cwd: projectRoot },
      cache: true,
      inputs: [
        'default',
        '^production',
        { externalDependencies: ['vitest', '@vitest/coverage-v8'] },
      ],
      outputs: [`{projectRoot}/${cacheDirName}`],
      metadata: {
        technologies: ['vitest'],
        description:
          'Warms the vitest fs module cache by importing the project barrel and running one trivial test. Every per-spec test-cov target dependsOn this, so they start with the cache pre-populated (fresh or restored from Nx Cloud).',
      },
    };
  }

  for (const relSpec of specs) {
    const specSlug = slug(relSpec);
    const targetName = `${prefix}--${relSpec}`;
    const covDir = `${coverageDirName}/${specSlug}`;

    /** @type {Array<any>} */
    const dependsOn = [];
    if (warmSpecs.length > 0) {
      // `params: 'ignore'` — the warm target doesn't need our --coverage
      // options forwarded; it isn't collecting coverage.
      dependsOn.push({ target: warmTargetName, params: 'ignore' });
    }

    targets[targetName] = {
      // Explicit per-target coverage output dir — no relying on config-side
      // process.argv sniffing. `--coverage.reporter=json` is what emits the
      // `coverage-final.json` that the merge step consumes.
      command:
        `vitest run ${relSpec}` +
        ` --coverage` +
        ` --coverage.reporter=json` +
        ` --coverage.reportsDirectory=${covDir}`,
      options: { cwd: projectRoot },
      cache: true,
      inputs: [
        'default',
        '^production',
        {
          externalDependencies: ['vitest', '@vitest/coverage-v8'],
        },
      ],
      outputs: [`{projectRoot}/${covDir}`],
      ...(dependsOn.length > 0 ? { dependsOn } : {}),
      metadata: {
        technologies: ['vitest'],
        description: `Run vitest for ${relSpec} with coverage (writes to ${covDir}).`,
      },
    };
    perSpecDeps.push({ target: targetName, params: 'forward' });
  }

  targets[mergeTargetName] = {
    command: `node ${mergeScriptRelative} ${coverageDirName}`,
    options: { cwd: projectRoot },
    cache: true,
    inputs: [
      { dependentTasksOutputFiles: '**/coverage-final.json' },
      { externalDependencies: ['istanbul-lib-coverage', 'istanbul-reports'] },
    ],
    outputs: [`{projectRoot}/${coverageDirName}/_merged`],
    dependsOn: perSpecDeps,
    metadata: {
      technologies: ['vitest'],
      description:
        'Stitch every per-spec coverage-final.json from this project into a single report at test-output/coverage/_merged.',
    },
  };

  targets[prefix] = {
    executor: 'nx:noop',
    cache: true,
    dependsOn: [{ target: mergeTargetName, params: 'forward' }],
    metadata: {
      technologies: ['vitest'],
      description:
        'Aggregate: runs every per-spec vitest target with coverage, then the merge step.',
    },
  };

  return {
    projects: {
      [projectRoot]: {
        targets,
        metadata: {
          targetGroups: {
            'Test (coverage)': Object.keys(targets),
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
   * @param {{targetNamePrefix?: string; coverageDirName?: string} | undefined} options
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
 * Ask vitest for the list of spec files it would run, using its own resolver
 * (respects include/exclude, testMatch, etc.). Same approach @nx/vitest uses.
 *
 * @param {string} absProjectRoot
 * @returns {Promise<string[]>} project-relative spec paths, sorted
 */
async function listVitestSpecs(absProjectRoot) {
  const { createVitest } = await import('vitest/node');
  const vitest = await createVitest('test', {
    root: absProjectRoot,
    dir: absProjectRoot,
    filesOnly: true,
    watch: false,
  });
  try {
    const specs = await vitest.getRelevantTestSpecifications();
    return specs
      .filter((s) => s.moduleId.startsWith(absProjectRoot))
      .map((s) => relative(absProjectRoot, s.moduleId).replace(/\\/g, '/'))
      .sort();
  } finally {
    await vitest.close();
  }
}

/** @param {string} s */
function slug(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
}
