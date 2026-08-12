import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import {
  Feature0019,
  filterFeature0019,
  sortFeature0019,
  reduceFeature0019,
  summarizeFeature0019,
  initialFeature0019State,
} from '../features/feature-0019/index.js';
import type { Feature0019Entry, Feature0019Id } from '../features/feature-0019/types.js';
import {
  Feature0020,
  filterFeature0020,
  sortFeature0020,
  reduceFeature0020,
  summarizeFeature0020,
  initialFeature0020State,
} from '../features/feature-0020/index.js';
import type { Feature0020Entry, Feature0020Id } from '../features/feature-0020/types.js';
import {
  Feature0021,
  filterFeature0021,
  sortFeature0021,
  reduceFeature0021,
  summarizeFeature0021,
  initialFeature0021State,
} from '../features/feature-0021/index.js';
import type { Feature0021Entry, Feature0021Id } from '../features/feature-0021/types.js';
import {
  Feature0022,
  filterFeature0022,
  sortFeature0022,
  reduceFeature0022,
  summarizeFeature0022,
  initialFeature0022State,
} from '../features/feature-0022/index.js';
import type { Feature0022Entry, Feature0022Id } from '../features/feature-0022/types.js';
import {
  Feature0023,
  filterFeature0023,
  sortFeature0023,
  reduceFeature0023,
  summarizeFeature0023,
  initialFeature0023State,
} from '../features/feature-0023/index.js';
import type { Feature0023Entry, Feature0023Id } from '../features/feature-0023/types.js';
import {
  Feature0024,
  filterFeature0024,
  sortFeature0024,
  reduceFeature0024,
  summarizeFeature0024,
  initialFeature0024State,
} from '../features/feature-0024/index.js';
import type { Feature0024Entry, Feature0024Id } from '../features/feature-0024/types.js';
import {
  Feature0025,
  filterFeature0025,
  sortFeature0025,
  reduceFeature0025,
  summarizeFeature0025,
  initialFeature0025State,
} from '../features/feature-0025/index.js';
import type { Feature0025Entry, Feature0025Id } from '../features/feature-0025/types.js';
import {
  Feature0026,
  filterFeature0026,
  sortFeature0026,
  reduceFeature0026,
  summarizeFeature0026,
  initialFeature0026State,
} from '../features/feature-0026/index.js';
import type { Feature0026Entry, Feature0026Id } from '../features/feature-0026/types.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-0007', () => {
  it('Feature0019: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0019Entry>(
      (idx, name, score) => ({
        id: (`Feature0019-${idx}`) as Feature0019Id,
        name,
        score,
        variant: 'variant-0019-0' as const,
        meta: { spec: 'spec-0007', pick: 0 },
      }),
      6,
      'spec-0007-0019',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0019(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0019(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0019(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0019(entries, {
          ...initialFeature0019State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0019State;
    state = reduceFeature0019(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0019(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0019(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0019(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0019([])).toMatch(/empty/);
    expect(summarizeFeature0019(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0019 label="Feature0019 #0" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0019')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0019-filter'), {
      target: { value: 'entry' },
    });
    const rowButtons = screen.getAllByLabelText(/^Row \d+ for /);
    expect(rowButtons.length).toBe(entries.length);
    // Click every row so every Row<N> component's onClick arrow gets
    // executed — otherwise unclicked rows' onClick={() => onPick?.(...)}
    // stays uncovered.
    for (const btn of rowButtons) fireEvent.click(btn);
    expect(onSelect).toHaveBeenCalledTimes(entries.length);
  });

  it('Feature0020: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0020Entry>(
      (idx, name, score) => ({
        id: (`Feature0020-${idx}`) as Feature0020Id,
        name,
        score,
        variant: 'variant-0020-0' as const,
        meta: { spec: 'spec-0007', pick: 1 },
      }),
      6,
      'spec-0007-0020',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0020(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0020(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0020(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0020(entries, {
          ...initialFeature0020State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0020State;
    state = reduceFeature0020(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0020(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0020(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0020(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0020([])).toMatch(/empty/);
    expect(summarizeFeature0020(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0020 label="Feature0020 #1" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0020')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0020-filter'), {
      target: { value: 'entry' },
    });
    const rowButtons = screen.getAllByLabelText(/^Row \d+ for /);
    expect(rowButtons.length).toBe(entries.length);
    // Click every row so every Row<N> component's onClick arrow gets
    // executed — otherwise unclicked rows' onClick={() => onPick?.(...)}
    // stays uncovered.
    for (const btn of rowButtons) fireEvent.click(btn);
    expect(onSelect).toHaveBeenCalledTimes(entries.length);
  });

  it('Feature0021: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0021Entry>(
      (idx, name, score) => ({
        id: (`Feature0021-${idx}`) as Feature0021Id,
        name,
        score,
        variant: 'variant-0021-0' as const,
        meta: { spec: 'spec-0007', pick: 2 },
      }),
      6,
      'spec-0007-0021',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0021(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0021(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0021(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0021(entries, {
          ...initialFeature0021State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0021State;
    state = reduceFeature0021(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0021(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0021(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0021(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0021([])).toMatch(/empty/);
    expect(summarizeFeature0021(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0021 label="Feature0021 #2" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0021')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0021-filter'), {
      target: { value: 'entry' },
    });
    const rowButtons = screen.getAllByLabelText(/^Row \d+ for /);
    expect(rowButtons.length).toBe(entries.length);
    // Click every row so every Row<N> component's onClick arrow gets
    // executed — otherwise unclicked rows' onClick={() => onPick?.(...)}
    // stays uncovered.
    for (const btn of rowButtons) fireEvent.click(btn);
    expect(onSelect).toHaveBeenCalledTimes(entries.length);
  });

  it('Feature0022: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0022Entry>(
      (idx, name, score) => ({
        id: (`Feature0022-${idx}`) as Feature0022Id,
        name,
        score,
        variant: 'variant-0022-0' as const,
        meta: { spec: 'spec-0007', pick: 3 },
      }),
      6,
      'spec-0007-0022',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0022(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0022(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0022(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0022(entries, {
          ...initialFeature0022State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0022State;
    state = reduceFeature0022(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0022(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0022(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0022(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0022([])).toMatch(/empty/);
    expect(summarizeFeature0022(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0022 label="Feature0022 #3" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0022')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0022-filter'), {
      target: { value: 'entry' },
    });
    const rowButtons = screen.getAllByLabelText(/^Row \d+ for /);
    expect(rowButtons.length).toBe(entries.length);
    // Click every row so every Row<N> component's onClick arrow gets
    // executed — otherwise unclicked rows' onClick={() => onPick?.(...)}
    // stays uncovered.
    for (const btn of rowButtons) fireEvent.click(btn);
    expect(onSelect).toHaveBeenCalledTimes(entries.length);
  });

  it('Feature0023: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0023Entry>(
      (idx, name, score) => ({
        id: (`Feature0023-${idx}`) as Feature0023Id,
        name,
        score,
        variant: 'variant-0023-0' as const,
        meta: { spec: 'spec-0007', pick: 4 },
      }),
      6,
      'spec-0007-0023',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0023(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0023(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0023(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0023(entries, {
          ...initialFeature0023State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0023State;
    state = reduceFeature0023(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0023(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0023(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0023(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0023([])).toMatch(/empty/);
    expect(summarizeFeature0023(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0023 label="Feature0023 #4" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0023')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0023-filter'), {
      target: { value: 'entry' },
    });
    const rowButtons = screen.getAllByLabelText(/^Row \d+ for /);
    expect(rowButtons.length).toBe(entries.length);
    // Click every row so every Row<N> component's onClick arrow gets
    // executed — otherwise unclicked rows' onClick={() => onPick?.(...)}
    // stays uncovered.
    for (const btn of rowButtons) fireEvent.click(btn);
    expect(onSelect).toHaveBeenCalledTimes(entries.length);
  });

  it('Feature0024: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0024Entry>(
      (idx, name, score) => ({
        id: (`Feature0024-${idx}`) as Feature0024Id,
        name,
        score,
        variant: 'variant-0024-0' as const,
        meta: { spec: 'spec-0007', pick: 5 },
      }),
      6,
      'spec-0007-0024',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0024(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0024(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0024(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0024(entries, {
          ...initialFeature0024State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0024State;
    state = reduceFeature0024(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0024(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0024(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0024(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0024([])).toMatch(/empty/);
    expect(summarizeFeature0024(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0024 label="Feature0024 #5" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0024')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0024-filter'), {
      target: { value: 'entry' },
    });
    const rowButtons = screen.getAllByLabelText(/^Row \d+ for /);
    expect(rowButtons.length).toBe(entries.length);
    // Click every row so every Row<N> component's onClick arrow gets
    // executed — otherwise unclicked rows' onClick={() => onPick?.(...)}
    // stays uncovered.
    for (const btn of rowButtons) fireEvent.click(btn);
    expect(onSelect).toHaveBeenCalledTimes(entries.length);
  });

  it('Feature0025: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0025Entry>(
      (idx, name, score) => ({
        id: (`Feature0025-${idx}`) as Feature0025Id,
        name,
        score,
        variant: 'variant-0025-0' as const,
        meta: { spec: 'spec-0007', pick: 6 },
      }),
      6,
      'spec-0007-0025',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0025(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0025(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0025(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0025(entries, {
          ...initialFeature0025State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0025State;
    state = reduceFeature0025(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0025(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0025(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0025(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0025([])).toMatch(/empty/);
    expect(summarizeFeature0025(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0025 label="Feature0025 #6" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0025')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0025-filter'), {
      target: { value: 'entry' },
    });
    const rowButtons = screen.getAllByLabelText(/^Row \d+ for /);
    expect(rowButtons.length).toBe(entries.length);
    // Click every row so every Row<N> component's onClick arrow gets
    // executed — otherwise unclicked rows' onClick={() => onPick?.(...)}
    // stays uncovered.
    for (const btn of rowButtons) fireEvent.click(btn);
    expect(onSelect).toHaveBeenCalledTimes(entries.length);
  });

  it('Feature0026: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0026Entry>(
      (idx, name, score) => ({
        id: (`Feature0026-${idx}`) as Feature0026Id,
        name,
        score,
        variant: 'variant-0026-0' as const,
        meta: { spec: 'spec-0007', pick: 7 },
      }),
      6,
      'spec-0007-0026',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0026(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0026(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0026(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0026(entries, {
          ...initialFeature0026State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0026State;
    state = reduceFeature0026(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0026(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0026(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0026(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0026([])).toMatch(/empty/);
    expect(summarizeFeature0026(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0026 label="Feature0026 #7" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0026')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0026-filter'), {
      target: { value: 'entry' },
    });
    const rowButtons = screen.getAllByLabelText(/^Row \d+ for /);
    expect(rowButtons.length).toBe(entries.length);
    // Click every row so every Row<N> component's onClick arrow gets
    // executed — otherwise unclicked rows' onClick={() => onPick?.(...)}
    // stays uncovered.
    for (const btn of rowButtons) fireEvent.click(btn);
    expect(onSelect).toHaveBeenCalledTimes(entries.length);
  });
});
