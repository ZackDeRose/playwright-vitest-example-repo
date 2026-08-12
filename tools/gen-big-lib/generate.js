#!/usr/bin/env node
// @ts-check
/**
 * Generates a large body of TSX/TS source and spec files into
 * `packages/big-lib/src/lib/generated/` so that running unit tests takes
 * non-trivial wall-clock time.
 *
 * The goal isn't a "realistic" app — it's to (a) make each spec's dep graph
 * large enough that vitest's per-invocation transform cost is measurable
 * and (b) share a chunk of that dep graph across many specs so the
 * atomization vs holistic gap becomes obvious.
 *
 * Dials (env vars, all optional):
 *
 *   BIG_LIB_FEATURES   — how many self-contained "feature" modules to emit
 *                        (each = component.tsx + logic.ts + types.ts + index.ts)
 *                        default: 60
 *   BIG_LIB_SPECS      — how many spec files to emit (each imports N features
 *                        + all shared modules)
 *                        default: 20
 *   BIG_LIB_IMPORTS    — how many features each spec pulls in
 *                        default: 8
 *   BIG_LIB_OUT        — output root
 *                        default: packages/big-lib/src/lib/generated
 *
 * Idempotent: wipes and re-emits the output dir on each run.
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

console.log(
  `Generating ${featureCount} features + ${specCount} spec files (each imports ${importsPerSpec} features) into ${outRoot}`,
);

rmSync(outRoot, { recursive: true, force: true });
mkdirSync(outRoot, { recursive: true });

// ---------- shared layer (imported by every spec + every feature) ----------

const sharedDir = join(outRoot, 'shared');
mkdirSync(sharedDir, { recursive: true });

writeFileSync(
  join(sharedDir, 'format.ts'),
  `export function formatId(prefix: string, id: number): string {
  return \`\${prefix}-\${String(id).padStart(4, '0')}\`;
}

export function humanize(input: string): string {
  return input
    .replace(/[-_]/g, ' ')
    .replace(/\\b\\w/g, (c) => c.toUpperCase())
    .trim();
}

export function truncate(input: string, max: number): string {
  return input.length <= max ? input : input.slice(0, max - 1) + '…';
}
`,
);

writeFileSync(
  join(sharedDir, 'math.ts'),
  `export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function sum(values: readonly number[]): number {
  return values.reduce((total, n) => total + n, 0);
}

export function average(values: readonly number[]): number {
  return values.length === 0 ? 0 : sum(values) / values.length;
}
`,
);

writeFileSync(
  join(sharedDir, 'registry.ts'),
  `import { formatId } from './format.js';
import { clamp } from './math.js';

export interface Entry {
  id: string;
  name: string;
  score: number;
}

export function makeEntry(prefix: string, index: number, name: string, raw: number): Entry {
  return {
    id: formatId(prefix, index),
    name,
    score: clamp(raw, 0, 100),
  };
}

export function topN(entries: readonly Entry[], n: number): Entry[] {
  return [...entries].sort((a, b) => b.score - a.score).slice(0, n);
}
`,
);

writeFileSync(
  join(sharedDir, 'index.ts'),
  `export * from './format.js';
export * from './math.js';
export * from './registry.js';
`,
);

// ---------- features (component + logic + types + barrel) ----------

const featureNames = [];
for (let i = 1; i <= featureCount; i++) {
  const featureId = String(i).padStart(3, '0');
  const dir = join(outRoot, 'features', `feature-${featureId}`);
  const componentName = `Feature${featureId}`;
  mkdirSync(dir, { recursive: true });
  featureNames.push({ id: featureId, componentName });

  writeFileSync(
    join(dir, 'types.ts'),
    `import type { Entry } from '../../shared/registry.js';

export interface ${componentName}Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface ${componentName}State {
  selectedId: string | null;
  filter: string;
}

export const initial${componentName}State: ${componentName}State = {
  selectedId: null,
  filter: '',
};
`,
  );

  writeFileSync(
    join(dir, 'logic.ts'),
    `import type { Entry } from '../../shared/registry.js';
import { average, sum } from '../../shared/math.js';
import { humanize, truncate } from '../../shared/format.js';
import type { ${componentName}State } from './types.js';

export function filterEntries(entries: readonly Entry[], filter: string): Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function summarize${componentName}(entries: readonly Entry[]): string {
  if (entries.length === 0) return '${componentName}: empty';
  const scores = entries.map((e) => e.score);
  const label = humanize('feature ${featureId}');
  return truncate(
    \`\${label}: \${entries.length} entries, avg=\${average(scores).toFixed(1)}, sum=\${sum(scores)}\`,
    120,
  );
}

export function reduce${componentName}(
  state: ${componentName}State,
  action:
    | { type: 'select'; id: string | null }
    | { type: 'filter'; value: string },
): ${componentName}State {
  switch (action.type) {
    case 'select':
      return { ...state, selectedId: action.id };
    case 'filter':
      return { ...state, filter: action.value };
  }
}
`,
  );

  writeFileSync(
    join(dir, 'component.tsx'),
    `import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduce${componentName},
  summarize${componentName},
} from './logic.js';
import {
  initial${componentName}State,
  type ${componentName}Props,
} from './types.js';

export function ${componentName}({ label, entries, onSelect }: ${componentName}Props) {
  const [state, dispatch] = useReducer(reduce${componentName}, initial${componentName}State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarize${componentName}(entries), [entries]);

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
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-${featureId}-entry"
            data-selected={state.selectedId === entry.id ? 'true' : 'false'}
          >
            <button
              type="button"
              onClick={() => {
                dispatch({ type: 'select', id: entry.id });
                onSelect?.(entry);
              }}
            >
              {entry.name} — {entry.score}
            </button>
          </li>
        ))}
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
export * from './types.js';
`,
  );
}

// ---------- shared spec helper (imported by every spec) ----------

writeFileSync(
  join(outRoot, 'test-helpers.ts'),
  `import { makeEntry, type Entry } from './shared/registry.js';

export function seedEntries(prefix: string, count: number): Entry[] {
  const entries: Entry[] = [];
  for (let i = 0; i < count; i++) {
    entries.push(
      makeEntry(prefix, i, \`Entry \${i}\`, ((i * 13 + prefix.length * 7) % 100)),
    );
  }
  return entries;
}
`,
);

// ---------- spec files (each imports N features) ----------

function sampleFeatures(specIndex, take) {
  // Rotate so specs overlap on their feature set, forcing shared re-transforms.
  const picked = [];
  for (let i = 0; i < take; i++) {
    picked.push(featureNames[(specIndex * 3 + i) % featureNames.length]);
  }
  return picked;
}

const specDir = join(outRoot, 'specs');
mkdirSync(specDir, { recursive: true });

for (let s = 1; s <= specCount; s++) {
  const specId = String(s).padStart(3, '0');
  const picks = sampleFeatures(s - 1, importsPerSpec);
  const importLines = picks
    .map(
      (p) =>
        `import { ${p.componentName}, summarize${p.componentName} } from '../features/feature-${p.id}/index.js';`,
    )
    .join('\n');

  const componentTests = picks
    .map(
      (p, i) => `  it('renders ${p.componentName} and reacts to filter', () => {
    const entries = seedEntries('${specId}-${p.id}', 6);
    render(<${p.componentName} label="${p.componentName} #${i}" entries={entries} />);
    expect(screen.getByTestId('feature-${p.id}')).toBeInTheDocument();
    const filter = screen.getByTestId('feature-${p.id}-filter');
    fireEvent.change(filter, { target: { value: 'Entry 1' } });
    expect(screen.getAllByTestId('feature-${p.id}-entry').length).toBeGreaterThan(0);
  });

  it('summarize${p.componentName} returns a non-empty string', () => {
    expect(summarize${p.componentName}(seedEntries('${specId}-${p.id}', 4))).toMatch(/entries/);
  });`,
    )
    .join('\n\n');

  writeFileSync(
    join(specDir, `spec-${specId}.spec.tsx`),
    `import { fireEvent, render, screen, cleanup } from '@testing-library/react';
${importLines}
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-${specId}', () => {
${componentTests}
});
`,
  );
}

// ---------- barrel that the library re-exports ----------

const barrelLines = [];
barrelLines.push(`export * from './shared/index.js';`);
for (const f of featureNames) {
  barrelLines.push(`export * from './features/feature-${f.id}/index.js';`);
}
writeFileSync(join(outRoot, 'index.ts'), barrelLines.join('\n') + '\n');

console.log(
  `Done. Wrote ${featureCount} features (${featureCount * 4} feature files) + ${specCount} spec files.`,
);
