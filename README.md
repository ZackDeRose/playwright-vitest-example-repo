# playwright-vitest-example-repo

A small Nx workspace demonstrating three concrete testing patterns for React
apps built with Vite:

1. **Playwright e2e that builds first and serves the built artifact** (no
   `nx serve` dependency).
2. **A custom Nx atomizer plugin that creates one target per Playwright test**
   (finer-grained than the official `@nx/playwright/plugin`, which atomizes
   per spec file).
3. **The `@nx/vitest` atomizer with a coverage-stitching step** that merges
   per-file coverage JSON into a single consolidated report.

The example app is a real (tiny) Todo app; the tests really exercise it.

## Projects

| Project              | Path                        | Role                                                          |
| -------------------- | --------------------------- | ------------------------------------------------------------- |
| `@org/todo-app`      | `packages/todo-app`         | React + Vite app (the Todo UI)                                |
| `@org/todo-utils`    | `packages/todo-utils`       | Tiny helper library consumed by the app                       |
| `@org/todo-app-e2e`  | `packages/todo-app-e2e`     | Playwright e2e tests                                          |
| `@org/big-lib`       | `packages/big-lib`          | **Generated** library (~260 files) for measuring vitest perf  |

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

## 3. Per-project vitest coverage atomizer + stitching

**Where:** `tools/nx-vitest-coverage/src/index.js` (plugin) +
`tools/nx-vitest-coverage/src/merge.js` (merger).

`@nx/vitest` already atomizes vitest at the spec-file level (its
`test-ci--<spec>` targets), but has no notion of coverage. Enabling coverage
in the vite config globally doesn't work — each atomized run writes to the
same `reportsDirectory` and clobbers the previous one, so "the last spec to
finish" wins. This repo adds a custom plugin that fixes that.

For every project with a vitest config, the plugin emits three related
targets:

| Target                     | What it does                                                                                                     |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `test-cov--<spec>`         | One per spec. Runs `vitest run <spec> --coverage --coverage.reportsDirectory=test-output/coverage/<unique-slug>`. |
| `test-cov--merge`          | Reads every per-spec `coverage-final.json` for THIS project, stitches with `istanbul-lib-coverage`, writes reports to `test-output/coverage/_merged/`. `dependsOn` all the per-spec targets. |
| `test-cov`                 | `nx:noop` aggregate. `dependsOn: [test-cov--merge]`. This is what you run.                                       |

Because each per-spec target has an explicit `--coverage.reportsDirectory`
under its own slug, they can't clobber each other. Because coverage lives
under each **project**'s `test-output/coverage/`, coverage is a
project-scoped concern (not a workspace one) — different projects can be
run, cached, and reported on independently.

Try it:

```sh
# Runs every test-cov--<spec> for todo-app (unique coverage dir per spec),
# then stitches into packages/todo-app/test-output/coverage/_merged/
npx nx run @org/todo-app:test-cov
open packages/todo-app/test-output/coverage/_merged/index.html

# Same for the library
npx nx run @org/todo-utils:test-cov
```

On Nx Agents you'd run `nx run-many -t test-cov` and the per-spec targets
distribute across machines; the merge is a fast pure-JS pass at the end.

Spec discovery uses vitest's own `createVitest` +
`getRelevantTestSpecifications` (same as `@nx/vitest`), so `include` /
`exclude` in the vitest config is respected.

---

## 4. Vitest atomization performance — `@org/big-lib`

`packages/big-lib` is a **generated** library that exists so we can measure
vitest atomization overhead — specifically, whether
`experimental.fsModuleCache` actually rescues per-file atomization.

The generator (`tools/gen-big-lib/generate.js`) is idempotent and tunable
via env vars:

| Env var                | Default | Effect                                                                                                                                        |
| ---------------------- | ------: | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `BIG_LIB_FEATURES`     |    `60` | Number of self-contained feature modules (each = component.tsx + logic.ts + types.ts + hooks.ts + index).                                     |
| `BIG_LIB_SPECS`        |    `20` | Number of spec files.                                                                                                                          |
| `BIG_LIB_IMPORTS`      |     `8` | Features each spec directly imports.                                                                                                          |
| `BIG_LIB_CROSS_LINKS`  |     `3` | Features each feature cross-imports from — adds depth to the graph.                                                                          |
| `BIG_LIB_SHARED_MODS`  |     `8` | Modules in the shared layer (kernel + shared-01…). Every feature imports from every shared module.                                            |
| `BIG_LIB_LOC_MULT`     |     `1` | Multiplier for per-component padding (row helpers, JSX volume).                                                                                |

`packages/big-lib/vite.config.mts` also honors `VITEST_FS_CACHE=0` to
disable the fs cache for A/B measurements without editing the config.

### The measurements that actually matter

The fs cache's contribution scales with per-spec transform work. Same
machine (Apple silicon), same 30 (or 20) sequential per-spec vitest
invocations, only difference is `VITEST_FS_CACHE=0` on the "off" runs:

| Scale     | Files | Tests | Loop, cache ON | Loop, cache OFF | Savings | % faster |
| --------- | ----: | ----: | -------------: | --------------: | ------: | -------: |
| Defaults  |   334 |   320 |   32.1s (×20) |          38.1s |    6.0s |     16 % |
| Cranked   |   806 |  1500 |   49.2s (×30) |          61.8s |   12.6s |     20 % |
| **Mega**  |  1596 |  4800 |   66.5s (×30) |         134.0s | **67.5s** | **50 %** |

The isolated per-invocation contribution (same spec, OS filesystem cache
warm both times, only fs cache toggled — the cleanest measure of what the
cache does per run):

| Scale    | wall, fs cache present | wall, fs cache deleted | per-invocation savings |
| -------- | ---------------------: | ---------------------: | ---------------------: |
| Defaults |                  1.39s |                  1.51s |                ~120 ms |
| Cranked  |                  1.50s |                  2.04s |                ~540 ms |
| Mega     |                  2.00s |                  4.08s |               **~2.1 s** |

At mega scale the cache LITERALLY halves per-invocation wall time.

Scale definitions:

- **Defaults**: 60 features, 20 specs, 8 imports/spec, 3 cross-links, 8 shared, LOC×1
- **Cranked**: `BIG_LIB_FEATURES=150 BIG_LIB_SPECS=30 BIG_LIB_IMPORTS=25 BIG_LIB_CROSS_LINKS=8 BIG_LIB_SHARED_MODS=20 BIG_LIB_LOC_MULT=3`
- **Mega**:    `BIG_LIB_FEATURES=300 BIG_LIB_SPECS=30 BIG_LIB_IMPORTS=80 BIG_LIB_CROSS_LINKS=20 BIG_LIB_SHARED_MODS=60 BIG_LIB_LOC_MULT=10`  (17 MB of source, 4800 tests)

Reproduce (regen at mega, then loop cache-on vs cache-off):

```sh
BIG_LIB_FEATURES=300 BIG_LIB_SPECS=30 BIG_LIB_IMPORTS=80 \
BIG_LIB_CROSS_LINKS=20 BIG_LIB_SHARED_MODS=60 BIG_LIB_LOC_MULT=10 \
  node tools/gen-big-lib/generate.js

cd packages/big-lib
rm -rf ../../node_modules/.experimental-vitest-cache

time (for i in $(seq 1 30); do
  s=$(printf 'spec-%04d' $i)
  npx vitest run src/lib/generated/specs/$s.spec.tsx > /dev/null 2>&1
done)

rm -rf ../../node_modules/.experimental-vitest-cache
time (for i in $(seq 1 30); do
  s=$(printf 'spec-%04d' $i)
  VITEST_FS_CACHE=0 npx vitest run src/lib/generated/specs/$s.spec.tsx > /dev/null 2>&1
done)
```

### The `test-cov--warm` task — sharing the fs cache across Nx Agents

Even with `experimental.fsModuleCache` on, the FIRST spec to run on any
given machine (or Nx Agent) still pays the full cold-cache cost — it's
the one that populates the cache dir. On a 30-agent Nx Cloud run,
that's 30× cold-cache invocations.

The `nx-vitest-coverage` plugin adds a **`test-cov--warm` target** to
close this gap:

- A checked-in `src/warm-cache.spec.ts` imports the library's public
  barrel plus test-time modules (`@testing-library/react`, jest-dom
  setup), so a single vitest run against it transforms every module
  any real spec will reach.
- Vitest's fs cache is redirected to `test-output/.vitest-cache`
  (inside the project, not `node_modules`) via
  `experimental.fsModuleCachePath`.
- The warm target declares that dir as an Nx `outputs` entry, so Nx
  captures the populated cache and — on Nx Cloud — shares it as a
  remote-cache artifact across every agent.
- Every `test-cov--<spec>` target `dependsOn: [test-cov--warm]`, so
  before any real spec runs, the cache is either freshly generated or
  restored from remote cache.

Measured at mega scale (17 MB of source, 1596 files):

| Warm task scenario                                            |    Wall |
| ------------------------------------------------------------- | ------: |
| Fresh generation (cold, no Nx cache hit)                      |  ~7.0s |
| Restored from Nx cache (`Cache: 1/1 hit`, populates 1566 entries) | **261 ms** |

That 261 ms is what every Nx Agent past the first pays, instead of the
7 s cold cost — and each of that agent's per-spec runs then starts at
~2 s wall instead of ~4 s.

Caveat: vitest hashes cache entries by absolute module `id`. Nx Cloud
Agents that check out to different absolute paths (`/root/workspace`
vs `/home/agent/workspace`) will get cache misses on the restored
entries. Most agent fleets use a consistent workspace root, but
measure this in your CI before promising the win.

### What this means for the "should we atomize vitest?" question

- **There is a hard per-invocation floor** (~1 s — node startup + vitest
  bootstrap + Vite server creation + plugin resolution + jsdom setup).
  No cache eliminates it.
- **`experimental.fsModuleCache` scales with per-spec transform work.**
  Small projects: 15–20 % faster (nice-to-have). Large projects with deep
  shared graphs and JSX-heavy trees: **cache halves per-invocation wall
  time** at mega scale. Turn it on; the beta caveat is real but the
  ceiling is high enough on real projects to be worth the risk.
- **`--coverage` compounds atomization cost.** V8's `convertCoverage`
  step re-invokes the vitest transform pipeline once per covered file,
  per invocation. The fs cache reduces the transforms feeding into it,
  but the per-file remap is still per-invocation.
- **Sweet spot for atomization is coarser than per-file.** Sharding
  (`--shard`) across a few processes amortizes the per-invocation floor
  much better than per-file targets. Per-file atomization makes sense
  when you need Nx Agent–grade retry granularity or flakiness isolation,
  not for raw wall-clock speed.

Source-code investigation (per-invocation vitest cost, what's cached,
coverage-v8's remap step) lives in the git history — see the commit that
adds this section for citations into `vitest/dist/chunks/cli-api.*.js` and
`@vitest/coverage-v8/dist/provider.js`.

---

## Handy commands

```sh
# Unit tests (holistic, one project at a time)
npx nx run @org/todo-app:test

# E2E (build → vite preview → playwright test)
npx nx run @org/todo-app-e2e:e2e

# Show every target Nx knows about for a project
npx nx show project @org/todo-app-e2e --web
```
