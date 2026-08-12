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

| Project              | Path                        | Role                                     |
| -------------------- | --------------------------- | ---------------------------------------- |
| `@org/todo-app`      | `packages/todo-app`         | React + Vite app (the Todo UI)           |
| `@org/todo-utils`    | `packages/todo-utils`       | Tiny helper library consumed by the app  |
| `@org/todo-app-e2e`  | `packages/todo-app-e2e`     | Playwright e2e tests                     |

Custom tooling lives under `tools/`:

- `tools/nx-playwright-per-test/` — custom Nx plugin (per-test Playwright atomizer + merge-reports)
- `tools/nx-vitest-coverage/` — custom Nx plugin (per-project vitest coverage atomizer + istanbul merge)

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

## Handy commands

```sh
# Unit tests (holistic, one project at a time)
npx nx run @org/todo-app:test

# E2E (build → vite preview → playwright test)
npx nx run @org/todo-app-e2e:e2e

# Show every target Nx knows about for a project
npx nx show project @org/todo-app-e2e --web
```
