# playwright-vitest-example-repo

A small Nx workspace demonstrating three concrete testing patterns for React
apps built with Vite:

1. **Playwright e2e that builds first and serves the built artifact** (no
   `nx serve` dependency).
2. **A custom Nx atomizer plugin that creates one target per Playwright test**
   (finer-grained than the official `@nx/playwright/plugin`, which atomizes
   per spec file).
3. **A per-project vitest coverage atomizer, stitching, and a warm-cache
   task** that shares vitest's transform cache across Nx Agents.

The example app is a real (tiny) Todo app; the tests really exercise it.

## Projects

| Project              | Path                        | Role                                                          |
| -------------------- | --------------------------- | ------------------------------------------------------------- |
| `@org/todo-app`      | `packages/todo-app`         | React + Vite app (the Todo UI)                                |
| `@org/todo-utils`    | `packages/todo-utils`       | Tiny helper library consumed by the app                       |
| `@org/todo-app-e2e`  | `packages/todo-app-e2e`     | Playwright e2e tests                                          |
| `@org/big-lib`       | `packages/big-lib`          | Generated library used for stressing the vitest cache (see `tools/gen-big-lib`) |

Custom tooling lives under `tools/`:

- `tools/nx-playwright-per-test/` — custom Nx plugin (per-test Playwright atomizer + merge-reports)
- `tools/nx-vitest-coverage/` — custom Nx plugin (per-project vitest coverage atomizer + istanbul merge)
- `tools/gen-big-lib/` — script that emits `packages/big-lib` at a configurable size

---

## 1. Playwright depends on `build`, serves the built artifact

**Where:** `packages/todo-app-e2e/playwright.config.ts` +
`packages/todo-app-e2e/project.json`

Rather than pointing Playwright's `webServer` at `nx serve todo-app` (which
spawns Vite's dev server — non-bundled, non-minified, not what real users
hit), we:

1. Depend on the app's `build` target through the Nx target's `dependsOn`:

   ```json
   "targets": {
     "e2e": {
       "dependsOn": [{ "projects": ["@org/todo-app"], "target": "build" }]
     }
   }
   ```

2. Point Playwright's `webServer.command` at `vite preview`, which serves the
   built `dist/` as a static site. This exercises the same bundle that ships
   to prod.

Try it:

```sh
npx nx run @org/todo-app-e2e:e2e
```

Nx builds `@org/todo-utils` and `@org/todo-app` first, then Playwright starts
`vite preview` against `packages/todo-app/dist/` and runs the tests.

---

## 2. Custom per-test Playwright atomizer

**Where:** `tools/nx-playwright-per-test/src/index.js` (registered in
`nx.json` under `plugins`)

The official `@nx/playwright/plugin` splits e2e tests by **spec file**:

```
e2e-ci--src/add-todo.spec.ts     (3 tests)
e2e-ci--src/filters.spec.ts      (4 tests)
```

This repo also registers a custom plugin that splits by **individual test**:

```
e2e-per-test--src/add-todo.spec.ts--adds-a-single-todo
e2e-per-test--src/add-todo.spec.ts--trims-whitespace-and-ignores-empty-input
e2e-per-test--src/add-todo.spec.ts--adds-multiple-todos
e2e-per-test--src/filters.spec.ts--completing-a-todo-updates-the-remaining-count
e2e-per-test--src/filters.spec.ts--active-filter-hides-completed-items
e2e-per-test--src/filters.spec.ts--completed-filter-shows-only-completed-items
e2e-per-test--src/filters.spec.ts--remove-button-removes-a-todo
```

Why finer? On Nx Agents, each target becomes an independently distributable
unit. Per-test atomization means a single slow or flaky test doesn't hold up
a whole file's worth of agent time — and a retry only re-runs the one test.

How it works: the plugin implements `createNodesV2` and, for each
`playwright.config.*` it finds, shells out to
`npx playwright test --list --reporter=json` in that project. Playwright
enumerates its own tests (nested describes, `test.each`, fixtures, etc.),
and the plugin emits one Nx target per spec. Each target invokes Playwright
with the `file:line` selector — precise and stable.

Run all per-test targets:

```sh
npx nx run @org/todo-app-e2e:e2e-per-test
```

Or one specific test:

```sh
npx nx run @org/todo-app-e2e:'e2e-per-test--src/add-todo.spec.ts--adds-a-single-todo'
```

**Merging reports:** each per-test run drops a `.zip` into `blob-report/`
(name is unique per test, controlled by `PLAYWRIGHT_BLOB_OUTPUT_FILE`). The
`e2e-per-test--merge-reports` target — using the same
`@nx/playwright:merge-reports` executor the official plugin uses — stitches
every blob into a single unified report. This mirrors the built-in
`e2e-ci--merge-reports` target one level finer.

```sh
CI=1 npx nx run @org/todo-app-e2e:e2e-per-test--merge-reports
# → packages/todo-app-e2e/playwright-report/index.html
```

(`CI=1` switches Playwright's second reporter from `list` to `html`; without
it the merged output only exercises the terminal reporter.)

See both atomizers side-by-side:

```sh
npx nx show project @org/todo-app-e2e --web
```

---

## 3. Per-project vitest coverage atomizer, stitching, and a warm-cache task

**Where:** `tools/nx-vitest-coverage/src/index.js` (plugin) +
`tools/nx-vitest-coverage/src/merge.js` (merger) + one
`src/warm-cache.spec.ts` per project.

The official `@nx/vitest` plugin already atomizes vitest at the spec-file
level (its `test-ci--<spec>` targets), but it leaves two problems on the
table that get worse the more you atomize:

1. **No notion of coverage.** Turning coverage on in the vite config
   doesn't work with atomization — every atomized run writes to the same
   `reportsDirectory` and clobbers the previous one, so "the last spec
   to finish" wins.
2. **A hard per-invocation floor.** Every `vitest run` invocation pays
   ~1 s for node startup + Vite server creation + plugin resolution +
   jsdom setup, and then re-transforms every module its spec touches. On
   a CI run distributed across N Nx Agents, every agent pays that
   cold-start cost separately.

The `nx-vitest-coverage` plugin closes both. For every project with a
vitest config it emits:

| Target                | What it does |
| --------------------- | ------------ |
| `test-cov--<spec>`    | One per spec. Runs `vitest run <spec> --coverage --coverage.reportsDirectory=test-output/coverage/<unique-slug>` — explicit per-target output dir so runs can't clobber. |
| `test-cov--warm`      | Runs vitest against `src/warm-cache.spec.ts` (see below). Populates the fs module cache. Declares the cache dir as an Nx output. |
| `test-cov--merge`     | Reads every per-spec `coverage-final.json` and stitches them with `istanbul-lib-coverage` into `test-output/coverage/_merged/` (html + lcov + json + text-summary). |
| `test-cov`            | `nx:noop` aggregate. `dependsOn: [test-cov--merge]`, which transitively pulls in every per-spec target and the warm task. This is what you run. |

Every `test-cov--<spec>` also `dependsOn: [test-cov--warm]`, so real spec
runs never start on a cold cache.

### The `experimental.fsModuleCache` mechanism

Vitest's persistent module-transform cache is guarded behind
`experimental.fsModuleCache: true` (a beta flag as of vitest 4.x). When
on, each transformed module is written to disk keyed by content hash and
served from that disk cache on subsequent runs, so vitest skips the
esbuild transform when a module hasn't changed.

By default the cache lives under `node_modules/.experimental-vitest-cache/`.
Each vite config in this repo overrides that with:

```ts
experimental: {
  fsModuleCache: process.env['VITEST_FS_CACHE'] !== '0',
  fsModuleCachePath: 'test-output/.vitest-cache',
},
```

That relocation is deliberate — moving the cache **inside the project**
means Nx can capture the directory as a task output, and Nx Cloud can
share it across agents like any other cached artifact. (Set
`VITEST_FS_CACHE=0` to A/B the cache off for measurement without editing
the config.)

The savings the cache gives you per invocation are bounded by
`sum(transform time for every module reachable from the spec)`. Small on
tiny projects; substantial on projects with deep shared graphs and
JSX/TSX-heavy trees.

### The `test-cov--warm` task and cross-agent sharing

Even with the fs cache enabled, the FIRST vitest run on any given machine
pays the full cold-cache cost — it's the one that populates the cache.
On a 30-agent CI run distributing per-spec targets, that's 30 cold-cache
invocations.

The warm task is the fix:

- **`src/warm-cache.spec.ts`** in each project imports the library's
  public barrel plus test-time modules (`@testing-library/react`,
  jest-dom setup), so one vitest invocation against it forces esbuild to
  transform every module any real spec will reach. Each transform lands
  in `test-output/.vitest-cache/`.
- **`test-cov--warm`** runs that spec once and declares
  `{projectRoot}/test-output/.vitest-cache` as an Nx `outputs` entry.
  Nx captures the populated cache; Nx Cloud uploads it to the remote
  cache like any other task output.
- On subsequent runs — or on any other Nx Agent — the warm task is a
  cache HIT. Nx restores the entire cache directory in a few hundred
  milliseconds. Every downstream `test-cov--<spec>` then starts with a
  fully populated fs cache and skips the transform step entirely.

The plugin recognizes the warm spec by naming convention (configurable
via the `warmSpecPattern` option) and excludes it from per-spec target
generation, so it doesn't get its own `test-cov--<spec>` target — it's
only ever run through `test-cov--warm`.

**Caveat:** vitest hashes cache entries by absolute module `id`. Nx
Cloud Agents that check out to different absolute paths
(`/root/workspace` vs `/home/agent/workspace`) will miss on the restored
entries. Most agent fleets use a consistent workspace root, but measure
in your CI before relying on it.

### Try it

```sh
# One project: runs every test-cov--<spec>, warms once, stitches coverage
npx nx run @org/todo-app:test-cov
open packages/todo-app/test-output/coverage/_merged/index.html

# All projects at once (parallel where possible)
npx nx run-many -t test-cov
```

Spec discovery uses vitest's own `createVitest` +
`getRelevantTestSpecifications` (same as `@nx/vitest`), so `include` /
`exclude` in each project's vitest config is respected.

---

## Handy commands

```sh
# Unit tests (holistic, one project at a time)
npx nx run @org/todo-app:test

# Atomized unit tests + warm + stitched coverage, across every project
npx nx run-many -t test-cov

# E2E (build → vite preview → playwright test)
npx nx run @org/todo-app-e2e:e2e

# Show every target Nx knows about for a project
npx nx show project @org/todo-app-e2e --web
```
