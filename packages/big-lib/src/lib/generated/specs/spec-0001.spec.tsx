import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import {
  Feature0001,
  filterFeature0001,
  sortFeature0001,
  reduceFeature0001,
  summarizeFeature0001,
  initialFeature0001State,
} from '../features/feature-0001/index.js';
import type { Feature0001Entry, Feature0001Id } from '../features/feature-0001/types.js';
import {
  Feature0002,
  filterFeature0002,
  sortFeature0002,
  reduceFeature0002,
  summarizeFeature0002,
  initialFeature0002State,
} from '../features/feature-0002/index.js';
import type { Feature0002Entry, Feature0002Id } from '../features/feature-0002/types.js';
import {
  Feature0003,
  filterFeature0003,
  sortFeature0003,
  reduceFeature0003,
  summarizeFeature0003,
  initialFeature0003State,
} from '../features/feature-0003/index.js';
import type { Feature0003Entry, Feature0003Id } from '../features/feature-0003/types.js';
import {
  Feature0004,
  filterFeature0004,
  sortFeature0004,
  reduceFeature0004,
  summarizeFeature0004,
  initialFeature0004State,
} from '../features/feature-0004/index.js';
import type { Feature0004Entry, Feature0004Id } from '../features/feature-0004/types.js';
import {
  Feature0005,
  filterFeature0005,
  sortFeature0005,
  reduceFeature0005,
  summarizeFeature0005,
  initialFeature0005State,
} from '../features/feature-0005/index.js';
import type { Feature0005Entry, Feature0005Id } from '../features/feature-0005/types.js';
import {
  Feature0006,
  filterFeature0006,
  sortFeature0006,
  reduceFeature0006,
  summarizeFeature0006,
  initialFeature0006State,
} from '../features/feature-0006/index.js';
import type { Feature0006Entry, Feature0006Id } from '../features/feature-0006/types.js';
import {
  Feature0007,
  filterFeature0007,
  sortFeature0007,
  reduceFeature0007,
  summarizeFeature0007,
  initialFeature0007State,
} from '../features/feature-0007/index.js';
import type { Feature0007Entry, Feature0007Id } from '../features/feature-0007/types.js';
import {
  Feature0008,
  filterFeature0008,
  sortFeature0008,
  reduceFeature0008,
  summarizeFeature0008,
  initialFeature0008State,
} from '../features/feature-0008/index.js';
import type { Feature0008Entry, Feature0008Id } from '../features/feature-0008/types.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-0001', () => {
  it('Feature0001: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0001Entry>(
      (idx, name, score) => ({
        id: (`Feature0001-${idx}`) as Feature0001Id,
        name,
        score,
        variant: 'variant-0001-0' as const,
        meta: { spec: 'spec-0001', pick: 0 },
      }),
      6,
      'spec-0001-0001',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0001(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0001(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0001(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0001(entries, {
          ...initialFeature0001State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0001State;
    state = reduceFeature0001(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0001(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0001(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0001(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0001([])).toMatch(/empty/);
    expect(summarizeFeature0001(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0001 label="Feature0001 #0" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0001')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0001-filter'), {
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

  it('Feature0002: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0002Entry>(
      (idx, name, score) => ({
        id: (`Feature0002-${idx}`) as Feature0002Id,
        name,
        score,
        variant: 'variant-0002-0' as const,
        meta: { spec: 'spec-0001', pick: 1 },
      }),
      6,
      'spec-0001-0002',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0002(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0002(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0002(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0002(entries, {
          ...initialFeature0002State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0002State;
    state = reduceFeature0002(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0002(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0002(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0002(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0002([])).toMatch(/empty/);
    expect(summarizeFeature0002(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0002 label="Feature0002 #1" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0002')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0002-filter'), {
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

  it('Feature0003: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0003Entry>(
      (idx, name, score) => ({
        id: (`Feature0003-${idx}`) as Feature0003Id,
        name,
        score,
        variant: 'variant-0003-0' as const,
        meta: { spec: 'spec-0001', pick: 2 },
      }),
      6,
      'spec-0001-0003',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0003(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0003(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0003(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0003(entries, {
          ...initialFeature0003State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0003State;
    state = reduceFeature0003(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0003(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0003(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0003(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0003([])).toMatch(/empty/);
    expect(summarizeFeature0003(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0003 label="Feature0003 #2" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0003')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0003-filter'), {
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

  it('Feature0004: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0004Entry>(
      (idx, name, score) => ({
        id: (`Feature0004-${idx}`) as Feature0004Id,
        name,
        score,
        variant: 'variant-0004-0' as const,
        meta: { spec: 'spec-0001', pick: 3 },
      }),
      6,
      'spec-0001-0004',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0004(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0004(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0004(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0004(entries, {
          ...initialFeature0004State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0004State;
    state = reduceFeature0004(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0004(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0004(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0004(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0004([])).toMatch(/empty/);
    expect(summarizeFeature0004(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0004 label="Feature0004 #3" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0004')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0004-filter'), {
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

  it('Feature0005: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0005Entry>(
      (idx, name, score) => ({
        id: (`Feature0005-${idx}`) as Feature0005Id,
        name,
        score,
        variant: 'variant-0005-0' as const,
        meta: { spec: 'spec-0001', pick: 4 },
      }),
      6,
      'spec-0001-0005',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0005(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0005(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0005(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0005(entries, {
          ...initialFeature0005State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0005State;
    state = reduceFeature0005(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0005(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0005(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0005(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0005([])).toMatch(/empty/);
    expect(summarizeFeature0005(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0005 label="Feature0005 #4" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0005')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0005-filter'), {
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

  it('Feature0006: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0006Entry>(
      (idx, name, score) => ({
        id: (`Feature0006-${idx}`) as Feature0006Id,
        name,
        score,
        variant: 'variant-0006-0' as const,
        meta: { spec: 'spec-0001', pick: 5 },
      }),
      6,
      'spec-0001-0006',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0006(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0006(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0006(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0006(entries, {
          ...initialFeature0006State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0006State;
    state = reduceFeature0006(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0006(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0006(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0006(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0006([])).toMatch(/empty/);
    expect(summarizeFeature0006(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0006 label="Feature0006 #5" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0006')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0006-filter'), {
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

  it('Feature0007: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0007Entry>(
      (idx, name, score) => ({
        id: (`Feature0007-${idx}`) as Feature0007Id,
        name,
        score,
        variant: 'variant-0007-0' as const,
        meta: { spec: 'spec-0001', pick: 6 },
      }),
      6,
      'spec-0001-0007',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0007(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0007(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0007(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0007(entries, {
          ...initialFeature0007State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0007State;
    state = reduceFeature0007(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0007(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0007(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0007(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0007([])).toMatch(/empty/);
    expect(summarizeFeature0007(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0007 label="Feature0007 #6" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0007')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0007-filter'), {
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

  it('Feature0008: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0008Entry>(
      (idx, name, score) => ({
        id: (`Feature0008-${idx}`) as Feature0008Id,
        name,
        score,
        variant: 'variant-0008-0' as const,
        meta: { spec: 'spec-0001', pick: 7 },
      }),
      6,
      'spec-0001-0008',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0008(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0008(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0008(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0008(entries, {
          ...initialFeature0008State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0008State;
    state = reduceFeature0008(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0008(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0008(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0008(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0008([])).toMatch(/empty/);
    expect(summarizeFeature0008(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0008 label="Feature0008 #7" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0008')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0008-filter'), {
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
