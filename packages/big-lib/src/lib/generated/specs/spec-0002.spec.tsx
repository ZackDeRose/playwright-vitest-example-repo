import { fireEvent, render, screen, cleanup } from '@testing-library/react';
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
import {
  Feature0009,
  filterFeature0009,
  sortFeature0009,
  reduceFeature0009,
  summarizeFeature0009,
  initialFeature0009State,
} from '../features/feature-0009/index.js';
import type { Feature0009Entry, Feature0009Id } from '../features/feature-0009/types.js';
import {
  Feature0010,
  filterFeature0010,
  sortFeature0010,
  reduceFeature0010,
  summarizeFeature0010,
  initialFeature0010State,
} from '../features/feature-0010/index.js';
import type { Feature0010Entry, Feature0010Id } from '../features/feature-0010/types.js';
import {
  Feature0011,
  filterFeature0011,
  sortFeature0011,
  reduceFeature0011,
  summarizeFeature0011,
  initialFeature0011State,
} from '../features/feature-0011/index.js';
import type { Feature0011Entry, Feature0011Id } from '../features/feature-0011/types.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-0002', () => {
  it('Feature0004: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0004Entry>(
      (idx, name, score) => ({
        id: (`Feature0004-${idx}`) as Feature0004Id,
        name,
        score,
        variant: 'variant-0004-0' as const,
        meta: { spec: 'spec-0002', pick: 0 },
      }),
      6,
      'spec-0002-0004',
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
    render(<Feature0004 label="Feature0004 #0" entries={entries} onSelect={onSelect} />);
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
        meta: { spec: 'spec-0002', pick: 1 },
      }),
      6,
      'spec-0002-0005',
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
    render(<Feature0005 label="Feature0005 #1" entries={entries} onSelect={onSelect} />);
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
        meta: { spec: 'spec-0002', pick: 2 },
      }),
      6,
      'spec-0002-0006',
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
    render(<Feature0006 label="Feature0006 #2" entries={entries} onSelect={onSelect} />);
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
        meta: { spec: 'spec-0002', pick: 3 },
      }),
      6,
      'spec-0002-0007',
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
    render(<Feature0007 label="Feature0007 #3" entries={entries} onSelect={onSelect} />);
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
        meta: { spec: 'spec-0002', pick: 4 },
      }),
      6,
      'spec-0002-0008',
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
    render(<Feature0008 label="Feature0008 #4" entries={entries} onSelect={onSelect} />);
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

  it('Feature0009: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0009Entry>(
      (idx, name, score) => ({
        id: (`Feature0009-${idx}`) as Feature0009Id,
        name,
        score,
        variant: 'variant-0009-0' as const,
        meta: { spec: 'spec-0002', pick: 5 },
      }),
      6,
      'spec-0002-0009',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0009(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0009(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0009(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0009(entries, {
          ...initialFeature0009State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0009State;
    state = reduceFeature0009(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0009(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0009(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0009(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0009([])).toMatch(/empty/);
    expect(summarizeFeature0009(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0009 label="Feature0009 #5" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0009')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0009-filter'), {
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

  it('Feature0010: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0010Entry>(
      (idx, name, score) => ({
        id: (`Feature0010-${idx}`) as Feature0010Id,
        name,
        score,
        variant: 'variant-0010-0' as const,
        meta: { spec: 'spec-0002', pick: 6 },
      }),
      6,
      'spec-0002-0010',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0010(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0010(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0010(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0010(entries, {
          ...initialFeature0010State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0010State;
    state = reduceFeature0010(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0010(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0010(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0010(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0010([])).toMatch(/empty/);
    expect(summarizeFeature0010(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0010 label="Feature0010 #6" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0010')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0010-filter'), {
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

  it('Feature0011: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0011Entry>(
      (idx, name, score) => ({
        id: (`Feature0011-${idx}`) as Feature0011Id,
        name,
        score,
        variant: 'variant-0011-0' as const,
        meta: { spec: 'spec-0002', pick: 7 },
      }),
      6,
      'spec-0002-0011',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0011(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0011(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0011(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0011(entries, {
          ...initialFeature0011State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0011State;
    state = reduceFeature0011(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0011(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0011(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0011(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0011([])).toMatch(/empty/);
    expect(summarizeFeature0011(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0011 label="Feature0011 #7" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0011')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0011-filter'), {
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
