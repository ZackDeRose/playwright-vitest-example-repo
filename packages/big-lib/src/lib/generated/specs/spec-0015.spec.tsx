import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import {
  Feature0043,
  filterFeature0043,
  sortFeature0043,
  reduceFeature0043,
  summarizeFeature0043,
  initialFeature0043State,
} from '../features/feature-0043/index.js';
import type { Feature0043Entry, Feature0043Id } from '../features/feature-0043/types.js';
import {
  Feature0044,
  filterFeature0044,
  sortFeature0044,
  reduceFeature0044,
  summarizeFeature0044,
  initialFeature0044State,
} from '../features/feature-0044/index.js';
import type { Feature0044Entry, Feature0044Id } from '../features/feature-0044/types.js';
import {
  Feature0045,
  filterFeature0045,
  sortFeature0045,
  reduceFeature0045,
  summarizeFeature0045,
  initialFeature0045State,
} from '../features/feature-0045/index.js';
import type { Feature0045Entry, Feature0045Id } from '../features/feature-0045/types.js';
import {
  Feature0046,
  filterFeature0046,
  sortFeature0046,
  reduceFeature0046,
  summarizeFeature0046,
  initialFeature0046State,
} from '../features/feature-0046/index.js';
import type { Feature0046Entry, Feature0046Id } from '../features/feature-0046/types.js';
import {
  Feature0047,
  filterFeature0047,
  sortFeature0047,
  reduceFeature0047,
  summarizeFeature0047,
  initialFeature0047State,
} from '../features/feature-0047/index.js';
import type { Feature0047Entry, Feature0047Id } from '../features/feature-0047/types.js';
import {
  Feature0048,
  filterFeature0048,
  sortFeature0048,
  reduceFeature0048,
  summarizeFeature0048,
  initialFeature0048State,
} from '../features/feature-0048/index.js';
import type { Feature0048Entry, Feature0048Id } from '../features/feature-0048/types.js';
import {
  Feature0049,
  filterFeature0049,
  sortFeature0049,
  reduceFeature0049,
  summarizeFeature0049,
  initialFeature0049State,
} from '../features/feature-0049/index.js';
import type { Feature0049Entry, Feature0049Id } from '../features/feature-0049/types.js';
import {
  Feature0050,
  filterFeature0050,
  sortFeature0050,
  reduceFeature0050,
  summarizeFeature0050,
  initialFeature0050State,
} from '../features/feature-0050/index.js';
import type { Feature0050Entry, Feature0050Id } from '../features/feature-0050/types.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-0015', () => {
  it('Feature0043: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0043Entry>(
      (idx, name, score) => ({
        id: (`Feature0043-${idx}`) as Feature0043Id,
        name,
        score,
        variant: 'variant-0043-0' as const,
        meta: { spec: 'spec-0015', pick: 0 },
      }),
      6,
      'spec-0015-0043',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0043(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0043(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0043(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0043(entries, {
          ...initialFeature0043State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0043State;
    state = reduceFeature0043(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0043(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0043(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0043(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0043([])).toMatch(/empty/);
    expect(summarizeFeature0043(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0043 label="Feature0043 #0" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0043')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0043-filter'), {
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

  it('Feature0044: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0044Entry>(
      (idx, name, score) => ({
        id: (`Feature0044-${idx}`) as Feature0044Id,
        name,
        score,
        variant: 'variant-0044-0' as const,
        meta: { spec: 'spec-0015', pick: 1 },
      }),
      6,
      'spec-0015-0044',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0044(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0044(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0044(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0044(entries, {
          ...initialFeature0044State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0044State;
    state = reduceFeature0044(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0044(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0044(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0044(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0044([])).toMatch(/empty/);
    expect(summarizeFeature0044(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0044 label="Feature0044 #1" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0044')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0044-filter'), {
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

  it('Feature0045: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0045Entry>(
      (idx, name, score) => ({
        id: (`Feature0045-${idx}`) as Feature0045Id,
        name,
        score,
        variant: 'variant-0045-0' as const,
        meta: { spec: 'spec-0015', pick: 2 },
      }),
      6,
      'spec-0015-0045',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0045(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0045(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0045(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0045(entries, {
          ...initialFeature0045State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0045State;
    state = reduceFeature0045(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0045(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0045(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0045(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0045([])).toMatch(/empty/);
    expect(summarizeFeature0045(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0045 label="Feature0045 #2" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0045')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0045-filter'), {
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

  it('Feature0046: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0046Entry>(
      (idx, name, score) => ({
        id: (`Feature0046-${idx}`) as Feature0046Id,
        name,
        score,
        variant: 'variant-0046-0' as const,
        meta: { spec: 'spec-0015', pick: 3 },
      }),
      6,
      'spec-0015-0046',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0046(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0046(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0046(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0046(entries, {
          ...initialFeature0046State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0046State;
    state = reduceFeature0046(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0046(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0046(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0046(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0046([])).toMatch(/empty/);
    expect(summarizeFeature0046(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0046 label="Feature0046 #3" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0046')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0046-filter'), {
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

  it('Feature0047: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0047Entry>(
      (idx, name, score) => ({
        id: (`Feature0047-${idx}`) as Feature0047Id,
        name,
        score,
        variant: 'variant-0047-0' as const,
        meta: { spec: 'spec-0015', pick: 4 },
      }),
      6,
      'spec-0015-0047',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0047(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0047(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0047(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0047(entries, {
          ...initialFeature0047State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0047State;
    state = reduceFeature0047(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0047(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0047(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0047(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0047([])).toMatch(/empty/);
    expect(summarizeFeature0047(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0047 label="Feature0047 #4" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0047')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0047-filter'), {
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

  it('Feature0048: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0048Entry>(
      (idx, name, score) => ({
        id: (`Feature0048-${idx}`) as Feature0048Id,
        name,
        score,
        variant: 'variant-0048-0' as const,
        meta: { spec: 'spec-0015', pick: 5 },
      }),
      6,
      'spec-0015-0048',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0048(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0048(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0048(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0048(entries, {
          ...initialFeature0048State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0048State;
    state = reduceFeature0048(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0048(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0048(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0048(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0048([])).toMatch(/empty/);
    expect(summarizeFeature0048(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0048 label="Feature0048 #5" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0048')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0048-filter'), {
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

  it('Feature0049: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0049Entry>(
      (idx, name, score) => ({
        id: (`Feature0049-${idx}`) as Feature0049Id,
        name,
        score,
        variant: 'variant-0049-0' as const,
        meta: { spec: 'spec-0015', pick: 6 },
      }),
      6,
      'spec-0015-0049',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0049(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0049(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0049(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0049(entries, {
          ...initialFeature0049State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0049State;
    state = reduceFeature0049(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0049(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0049(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0049(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0049([])).toMatch(/empty/);
    expect(summarizeFeature0049(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0049 label="Feature0049 #6" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0049')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0049-filter'), {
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

  it('Feature0050: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0050Entry>(
      (idx, name, score) => ({
        id: (`Feature0050-${idx}`) as Feature0050Id,
        name,
        score,
        variant: 'variant-0050-0' as const,
        meta: { spec: 'spec-0015', pick: 7 },
      }),
      6,
      'spec-0015-0050',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0050(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0050(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0050(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0050(entries, {
          ...initialFeature0050State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0050State;
    state = reduceFeature0050(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0050(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0050(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0050(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0050([])).toMatch(/empty/);
    expect(summarizeFeature0050(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0050 label="Feature0050 #7" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0050')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0050-filter'), {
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
