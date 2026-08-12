#!/usr/bin/env node
// @ts-check
/**
 * Per-project vitest coverage merger. Invoked from a project's root with a
 * single arg: the coverage directory (relative to that project root) where
 * the atomizer's per-spec sub-directories live.
 *
 * Layout it expects (cwd = a project root):
 *
 *   <coverageDir>/
 *     <spec-slug-1>/coverage-final.json
 *     <spec-slug-2>/coverage-final.json
 *     ...
 *
 * Produces:
 *
 *   <coverageDir>/_merged/
 *     index.html                ← browsable report
 *     lcov.info                 ← for CI ingestion (Codecov, Sonar, …)
 *     coverage-final.json       ← merged raw form
 *     coverage-summary.json     ← totals per file/project
 *
 * The merge itself is a straight `istanbul-lib-coverage` map merge: per-line,
 * per-branch, per-function hit counts sum across the input reports.
 */

const { readFileSync, mkdirSync, rmSync, existsSync } = require('node:fs');
const { join, resolve } = require('node:path');
const { globSync } = require('glob');
const libCoverage = require('istanbul-lib-coverage');
const libReport = require('istanbul-lib-report');
const reports = require('istanbul-reports');

const [, , coverageDirArg] = process.argv;
if (!coverageDirArg) {
  console.error(
    'Usage: node merge.js <coverage-dir-relative-to-project-root>',
  );
  process.exit(2);
}

const projectRoot = process.cwd();
const coverageRoot = resolve(projectRoot, coverageDirArg);
const outDir = join(coverageRoot, '_merged');

if (!existsSync(coverageRoot)) {
  console.error(`Coverage directory does not exist: ${coverageRoot}`);
  process.exit(1);
}

const files = globSync('*/coverage-final.json', {
  cwd: coverageRoot,
  absolute: true,
  ignore: ['_merged/**'],
});

if (files.length === 0) {
  console.error(
    `No per-spec coverage files found under ${coverageRoot}. ` +
      `Run the test-cov--<spec> targets first.`,
  );
  process.exit(1);
}

const map = libCoverage.createCoverageMap({});
for (const file of files) {
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  map.merge(raw);
  console.log(
    `merged ${file.slice(coverageRoot.length + 1)} (${Object.keys(raw).length} files)`,
  );
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const context = libReport.createContext({
  dir: outDir,
  coverageMap: map,
  defaultSummarizer: 'nested',
});

for (const reporter of ['html', 'lcov', 'json', 'json-summary', 'text-summary']) {
  reports.create(/** @type {any} */ (reporter)).execute(context);
}

console.log(`\nMerged report written to ${outDir}`);
