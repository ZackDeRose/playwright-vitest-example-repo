#!/usr/bin/env node
// @ts-check
/**
 * Generates a large body of TSX/TS source and spec files into
 * `packages/big-lib/src/lib/generated/` so that running unit tests takes
 * non-trivial wall-clock time — and, more importantly, so that vitest's
 * per-invocation transform time is a meaningful chunk of per-invocation cost.
 *
 * The goal isn't "realistic code" — it's a controllable workload for
 * measuring vitest atomization overhead, and for measuring whether
 * `experimental.fsModuleCache` actually helps at a given scale.
 *
 * ## What determines whether the fs cache helps
 *
 * The cache's savings ceiling per invocation is
 *   sum(transform time for every module reachable from the spec)
 * So to raise the ceiling we do all of the following:
 *
 *   • per-file transform cost      — bigger files, more JSX, more parsed TS
 *   • per-spec graph size          — more imports per spec
 *   • cross-feature linking        — features import from other features,
 *                                     making the reachable closure bigger
 *                                     than the direct import count suggests
 *   • shared-graph density         — every spec imports a big shared layer,
 *                                     so cross-invocation reuse is high
 *
 * ## Dials (env vars, all optional)
 *
 *   BIG_LIB_FEATURES     features to emit (default 60)
 *   BIG_LIB_SPECS        spec files to emit (default 20)
 *   BIG_LIB_IMPORTS      features each spec imports directly (default 8)
 *   BIG_LIB_CROSS_LINKS  other features each feature imports (default 3)
 *                        — creates depth in the graph
 *   BIG_LIB_LOC_MULT     multiplier for extra padding per component
 *                        (default 1). Bumping this to 5 makes every
 *                        component.tsx roughly 5× bigger without changing
 *                        the shape of the code.
 *   BIG_LIB_SHARED_MODS  number of shared modules to emit (default 8)
 *   BIG_LIB_OUT          output root
 *                        (default: packages/big-lib/src/lib/generated)
 *
 * Idempotent — wipes and re-emits the output dir on each run.
 */

const { mkdirSync, rmSync, writeFileSync } = require('node:fs');
const { join, resolve } = require('node:path');

const workspaceRoot = resolve(__dirname, '..', '..');
const outRoot = resolve(
  workspaceRoot,
  process.env.BIG_LIB_OUT ?? 'packages/big-lib/src/lib/generated',
);
const featureCount = Number(process.env.BIG_LIB_FEATURES ?? 60);
const specCount = Number(process.env.BIG_LIB_SPECS ?? 20);
const importsPerSpec = Number(process.env.BIG_LIB_IMPORTS ?? 8);
const crossLinks = Number(process.env.BIG_LIB_CROSS_LINKS ?? 3);
const locMultiplier = Number(process.env.BIG_LIB_LOC_MULT ?? 1);
const sharedModCount = Number(process.env.BIG_LIB_SHARED_MODS ?? 8);

console.log(
  `Generating: features=${featureCount}, specs=${specCount}, imports/spec=${importsPerSpec}, cross-links=${crossLinks}, shared=${sharedModCount}, LOC mult=${locMultiplier}`,
);
console.log(`Out: ${outRoot}`);

rmSync(outRoot, { recursive: true, force: true });
mkdirSync(outRoot, { recursive: true });

// ============================================================================
// SHARED LAYER  — reachable from every feature and every spec.
// Emits BIG_LIB_SHARED_MODS files worth of interconnected TS with elaborate
// type definitions. Bigger shared layer ⇒ bigger transitive closure per spec.
// ============================================================================

const sharedDir = join(outRoot, 'shared');
mkdirSync(sharedDir, { recursive: true });

// A base file that everything else in shared depends on.
writeFileSync(
  join(sharedDir, 'kernel.ts'),
  `// Core primitives used throughout the shared layer and every feature.

export type Brand<T, B extends string> = T & { readonly __brand: B };

export type EntryId = Brand<string, 'EntryId'>;
export type FeatureId = Brand<string, 'FeatureId'>;
export type Score = Brand<number, 'Score'>;

export type DeepReadonly<T> = T extends (infer U)[]
  ? ReadonlyArray<DeepReadonly<U>>
  : T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T;

export type Union<T extends string> = { [K in T]: K }[T];

export type Result<T, E = Error> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

export function isOk<T, E>(r: Result<T, E>): r is { ok: true; value: T } {
  return r.ok;
}

export function unwrap<T, E>(r: Result<T, E>): T {
  if (r.ok) return r.value;
  throw r.error;
}
`,
);

// Emit a chain of shared modules, each importing from kernel and from the
// previous module in the chain. Every feature will import from all of these,
// so the "reachable graph per spec" grows linearly with sharedModCount.
for (let i = 1; i <= sharedModCount; i++) {
  const prev = i === 1 ? 'kernel' : `shared-${String(i - 1).padStart(2, '0')}`;
  const name = `shared-${String(i).padStart(2, '0')}`;

  writeFileSync(
    join(sharedDir, `${name}.ts`),
    `import type { Brand, DeepReadonly, Result } from './kernel.js';
${i === 1 ? '' : `import type { Level${i - 1} } from './${prev}.js';`}
import { ok, err } from './kernel.js';

// Elaborate type surface — esbuild strips these but still has to parse
// every character.
export type Level${i} = ${
      i === 1
        ? `{ tag: 'level-1'; payload: string }`
        : `Level${i - 1} | { tag: 'level-${i}'; depth: ${i}; nested: DeepReadonly<Record<string, Level${i - 1}[]>> }`
    };

export type Union${i} =
${Array.from({ length: 12 }, (_, k) => `  | 'variant-${i}-${k}'`).join('\n')};

export interface Config${i} {
${Array.from({ length: 20 }, (_, k) =>
  `  readonly field${k}: Brand<string, 'F${i}${k}'> | null;`,
).join('\n')}
}

export function process${i}(input: readonly Level${i}[]): Result<number, string> {
  if (input.length === 0) return err('empty');
  let total = 0;
  for (const item of input) {
    switch (item.tag) {
${Array.from({ length: i }, (_, k) => `      case 'level-${k + 1}':
        total += ${k + 1};
        break;`).join('\n')}
    }
  }
  return ok(total);
}

export const registry${i}: ReadonlyMap<Union${i}, Config${i}> = new Map();

${Array.from({ length: 8 }, (_, k) => `export function helper${i}_${k}(x: number): number { return x + ${i * k}; }`).join('\n')}
`,
  );
}

// Shared barrel re-exporting the whole layer.
writeFileSync(
  join(sharedDir, 'index.ts'),
  [
    `export * from './kernel.js';`,
    ...Array.from(
      { length: sharedModCount },
      (_, i) => `export * from './shared-${String(i + 1).padStart(2, '0')}.js';`,
    ),
  ].join('\n') + '\n',
);

// ============================================================================
// FEATURES  — each has component.tsx + logic.ts + types.ts + hooks.ts + index
// ============================================================================

const featureNames = [];
for (let i = 1; i <= featureCount; i++) {
  const featureId = String(i).padStart(4, '0');
  const dir = join(outRoot, 'features', `feature-${featureId}`);
  const componentName = `Feature${featureId}`;
  mkdirSync(dir, { recursive: true });
  featureNames.push({ id: featureId, componentName });
}

// Which features each feature cross-imports from — created after we know
// featureNames, so ids are stable.
function crossImportsFor(index) {
  if (crossLinks <= 0 || featureCount <= 1) return [];
  const out = [];
  for (let k = 1; k <= crossLinks; k++) {
    // Deterministic prime-ish stride so imports overlap without collapsing.
    const idx = (index + k * 7) % featureCount;
    if (idx !== index) out.push(featureNames[idx]);
  }
  return out;
}

for (let i = 0; i < featureCount; i++) {
  const { id: featureId, componentName } = featureNames[i];
  const dir = join(outRoot, 'features', `feature-${featureId}`);
  const cross = crossImportsFor(i);

  writeFileSync(
    join(dir, 'types.ts'),
    `import type { Brand, DeepReadonly, Union, Level${sharedModCount} } from '../../shared/index.js';

export type ${componentName}Id = Brand<string, '${componentName}Id'>;

export type ${componentName}Variant =
${Array.from({ length: 10 }, (_, k) => `  | 'variant-${featureId}-${k}'`).join('\n')};

export interface ${componentName}Entry {
  readonly id: ${componentName}Id;
  readonly name: string;
  readonly score: number;
  readonly variant: ${componentName}Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface ${componentName}Props {
  readonly label: string;
  readonly entries: ReadonlyArray<${componentName}Entry>;
  readonly variant?: ${componentName}Variant;
  readonly onSelect?: (entry: ${componentName}Entry) => void;
}

export interface ${componentName}State {
  readonly selectedId: ${componentName}Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level${sharedModCount}[];
}

export const initial${componentName}State: ${componentName}State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type ${componentName}Action =
  | { readonly type: 'select'; readonly id: ${componentName}Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: ${componentName}State['sortBy']; readonly dir: ${componentName}State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level${sharedModCount} };
`,
  );

  const crossImportTypes =
    cross.length === 0
      ? ''
      : cross
          .map(
            (c) =>
              `import type { ${c.componentName}Entry } from '../feature-${c.id}/types.js';`,
          )
          .join('\n') + '\n';
  const crossImportLogic =
    cross.length === 0
      ? ''
      : cross
          .map((c) => `import { summarize${c.componentName} } from '../feature-${c.id}/logic.js';`)
          .join('\n') + '\n';

  writeFileSync(
    join(dir, 'logic.ts'),
    `${crossImportTypes}${crossImportLogic}import { process${sharedModCount}, unwrap } from '../../shared/index.js';
import type {
  ${componentName}Action,
  ${componentName}Entry,
  ${componentName}State,
} from './types.js';

export function filter${componentName}(
  entries: readonly ${componentName}Entry[],
  filter: string,
): ${componentName}Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sort${componentName}(
  entries: readonly ${componentName}Entry[],
  state: ${componentName}State,
): ${componentName}Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarize${componentName}(
  entries: readonly ${componentName}Entry[],
): string {
  if (entries.length === 0) return '${componentName}: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
${
  cross.length === 0
    ? ''
    : cross
        .map(
          (c) => `  // Reach into a cross-linked feature to force transitive transform of ${c.componentName}.
  void summarize${c.componentName};`,
        )
        .join('\n') + '\n'
}  const processed = process${sharedModCount}([]);
  void unwrap;
  return \`${componentName}: \${entries.length} entries, avg=\${avg.toFixed(1)}, processed=\${processed.ok ? processed.value : 'err'}\`;
}

export function reduce${componentName}(
  state: ${componentName}State,
  action: ${componentName}Action,
): ${componentName}State {
  switch (action.type) {
    case 'select':
      return { ...state, selectedId: action.id };
    case 'filter':
      return { ...state, filter: action.value };
    case 'sort':
      return { ...state, sortBy: action.by, sortDir: action.dir };
    case 'push-level':
      return { ...state, levels: [...state.levels, action.level] };
  }
}
`,
  );

  writeFileSync(
    join(dir, 'hooks.ts'),
    `import { useCallback, useMemo, useReducer } from 'react';
import {
  filter${componentName},
  reduce${componentName},
  sort${componentName},
  summarize${componentName},
} from './logic.js';
import {
  initial${componentName}State,
  type ${componentName}Entry,
  type ${componentName}State,
} from './types.js';

export function use${componentName}(entries: readonly ${componentName}Entry[]) {
  const [state, dispatch] = useReducer(reduce${componentName}, initial${componentName}State);
  const filtered = useMemo(
    () => filter${componentName}(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sort${componentName}(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarize${componentName}(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: ${componentName}State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
`,
  );

  // Padded component body. locMultiplier scales the number of inline helper
  // components emitted so file size (and hence transform cost) is tunable.
  const paddedHelpers = Array.from({ length: 4 * locMultiplier }, (_, k) => `
function ${componentName}Row${k}({ entry, onPick }: { entry: ${componentName}Entry; onPick?: (id: ${componentName}Id) => void }) {
  return (
    <li data-testid="feature-${featureId}-row-${k}" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={\`Row ${k} for \${entry.name}\`}
      >
        <span data-testid="feature-${featureId}-row-${k}-name">{entry.name}</span>
        <span data-testid="feature-${featureId}-row-${k}-score">{entry.score}</span>
        <span data-testid="feature-${featureId}-row-${k}-variant">{entry.variant}</span>
      </button>
    </li>
  );
}
`).join('\n');

  writeFileSync(
    join(dir, 'component.tsx'),
    `import { useCallback } from 'react';
import { use${componentName} } from './hooks.js';
import type {
  ${componentName}Entry,
  ${componentName}Id,
  ${componentName}Props,
} from './types.js';

${paddedHelpers}

export function ${componentName}({ label, entries, onSelect }: ${componentName}Props) {
  const { state, visible, summary, setFilter, select } = use${componentName}(entries);

  const handlePick = useCallback(
    (id: ${componentName}Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-${featureId}" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-${featureId}-summary">{summary}</p>
      </header>
      <input
        aria-label={\`Filter \${label}\`}
        data-testid="feature-${featureId}-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: ${componentName}Entry, index: number) => {
          const RowComponent = [${Array.from(
            { length: 4 * locMultiplier },
            (_, k) => `${componentName}Row${k}`,
          ).join(', ')}][index % ${4 * locMultiplier}];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default ${componentName};
`,
  );

  writeFileSync(
    join(dir, 'index.ts'),
    `export * from './component.js';
export * from './logic.js';
export * from './hooks.js';
export * from './types.js';
`,
  );
}

// ============================================================================
// SPEC HELPERS  — imported by every spec
// ============================================================================

writeFileSync(
  join(outRoot, 'test-helpers.ts'),
  `import type { Brand } from './shared/index.js';

export function seedEntries<T extends { id: Brand<string, string> }>(
  make: (i: number, name: string, score: number) => T,
  count: number,
  prefix: string,
): T[] {
  const out: T[] = [];
  for (let i = 0; i < count; i++) {
    out.push(make(i, \`\${prefix} entry \${i}\`, (i * 13 + prefix.length * 7) % 100));
  }
  return out;
}
`,
);

// ============================================================================
// SPECS
// ============================================================================

function sampleFeatures(specIndex, take) {
  const picked = [];
  for (let i = 0; i < take; i++) {
    picked.push(featureNames[(specIndex * 3 + i) % featureNames.length]);
  }
  return picked;
}

const specDir = join(outRoot, 'specs');
mkdirSync(specDir, { recursive: true });

for (let s = 1; s <= specCount; s++) {
  const specId = String(s).padStart(4, '0');
  const picks = sampleFeatures(s - 1, importsPerSpec);
  const importLines = picks
    .map(
      (p) =>
        `import { ${p.componentName}, summarize${p.componentName} } from '../features/feature-${p.id}/index.js';
import type { ${p.componentName}Entry, ${p.componentName}Id } from '../features/feature-${p.id}/types.js';`,
    )
    .join('\n');

  const componentTests = picks
    .map(
      (p, i) => `  it('renders ${p.componentName} and reacts to filter', () => {
    const entries: ${p.componentName}Entry[] = Array.from({ length: 6 }, (_, k) => ({
      id: (\`${p.componentName}-\${k}\`) as ${p.componentName}Id,
      name: \`Entry \${k}\`,
      score: (k * 13) % 100,
      variant: 'variant-${p.id}-0' as const,
      meta: {},
    }));
    render(<${p.componentName} label="${p.componentName} #${i}" entries={entries} />);
    expect(screen.getByTestId('feature-${p.id}')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-${p.id}-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-${p.id}-row-0').length).toBeGreaterThan(0);
  });

  it('summarize${p.componentName} returns a non-empty string', () => {
    expect(summarize${p.componentName}([])).toMatch(/empty/);
  });`,
    )
    .join('\n\n');

  writeFileSync(
    join(specDir, `spec-${specId}.spec.tsx`),
    `import { fireEvent, render, screen, cleanup } from '@testing-library/react';
${importLines}
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());
void seedEntries;

describe('spec-${specId}', () => {
${componentTests}
});
`,
  );
}

// ============================================================================
// PUBLIC BARREL
// ============================================================================

writeFileSync(
  join(outRoot, 'index.ts'),
  [
    `export * from './shared/index.js';`,
    ...featureNames.map(
      (f) => `export * from './features/feature-${f.id}/index.js';`,
    ),
  ].join('\n') + '\n',
);

console.log(
  `Done. Wrote ${featureCount} features (${featureCount * 5} feature files) + ${specCount} spec files.`,
);
console.log(
  `Shared layer: ${sharedModCount + 2} files. Each feature cross-imports from ${crossLinks} others.`,
);
