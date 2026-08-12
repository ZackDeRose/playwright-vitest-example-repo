import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import {
  Feature0052,
  filterFeature0052,
  sortFeature0052,
  reduceFeature0052,
  summarizeFeature0052,
  initialFeature0052State,
} from '../features/feature-0052/index.js';
import type { Feature0052Entry, Feature0052Id } from '../features/feature-0052/types.js';
import {
  Feature0053,
  filterFeature0053,
  sortFeature0053,
  reduceFeature0053,
  summarizeFeature0053,
  initialFeature0053State,
} from '../features/feature-0053/index.js';
import type { Feature0053Entry, Feature0053Id } from '../features/feature-0053/types.js';
import {
  Feature0054,
  filterFeature0054,
  sortFeature0054,
  reduceFeature0054,
  summarizeFeature0054,
  initialFeature0054State,
} from '../features/feature-0054/index.js';
import type { Feature0054Entry, Feature0054Id } from '../features/feature-0054/types.js';
import {
  Feature0055,
  filterFeature0055,
  sortFeature0055,
  reduceFeature0055,
  summarizeFeature0055,
  initialFeature0055State,
} from '../features/feature-0055/index.js';
import type { Feature0055Entry, Feature0055Id } from '../features/feature-0055/types.js';
import {
  Feature0056,
  filterFeature0056,
  sortFeature0056,
  reduceFeature0056,
  summarizeFeature0056,
  initialFeature0056State,
} from '../features/feature-0056/index.js';
import type { Feature0056Entry, Feature0056Id } from '../features/feature-0056/types.js';
import {
  Feature0057,
  filterFeature0057,
  sortFeature0057,
  reduceFeature0057,
  summarizeFeature0057,
  initialFeature0057State,
} from '../features/feature-0057/index.js';
import type { Feature0057Entry, Feature0057Id } from '../features/feature-0057/types.js';
import {
  Feature0058,
  filterFeature0058,
  sortFeature0058,
  reduceFeature0058,
  summarizeFeature0058,
  initialFeature0058State,
} from '../features/feature-0058/index.js';
import type { Feature0058Entry, Feature0058Id } from '../features/feature-0058/types.js';
import {
  Feature0059,
  filterFeature0059,
  sortFeature0059,
  reduceFeature0059,
  summarizeFeature0059,
  initialFeature0059State,
} from '../features/feature-0059/index.js';
import type { Feature0059Entry, Feature0059Id } from '../features/feature-0059/types.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-0018', () => {
  it('Feature0052: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0052Entry>(
      (idx, name, score) => ({
        id: (`Feature0052-${idx}`) as Feature0052Id,
        name,
        score,
        variant: 'variant-0052-0' as const,
        meta: { spec: 'spec-0018', pick: 0 },
      }),
      6,
      'spec-0018-0052',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0052(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0052(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0052(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0052(entries, {
          ...initialFeature0052State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0052State;
    state = reduceFeature0052(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0052(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0052(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0052(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0052([])).toMatch(/empty/);
    expect(summarizeFeature0052(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0052 label="Feature0052 #0" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0052')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0052-filter'), {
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

  it('Feature0053: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0053Entry>(
      (idx, name, score) => ({
        id: (`Feature0053-${idx}`) as Feature0053Id,
        name,
        score,
        variant: 'variant-0053-0' as const,
        meta: { spec: 'spec-0018', pick: 1 },
      }),
      6,
      'spec-0018-0053',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0053(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0053(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0053(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0053(entries, {
          ...initialFeature0053State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0053State;
    state = reduceFeature0053(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0053(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0053(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0053(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0053([])).toMatch(/empty/);
    expect(summarizeFeature0053(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0053 label="Feature0053 #1" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0053')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0053-filter'), {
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

  it('Feature0054: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0054Entry>(
      (idx, name, score) => ({
        id: (`Feature0054-${idx}`) as Feature0054Id,
        name,
        score,
        variant: 'variant-0054-0' as const,
        meta: { spec: 'spec-0018', pick: 2 },
      }),
      6,
      'spec-0018-0054',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0054(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0054(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0054(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0054(entries, {
          ...initialFeature0054State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0054State;
    state = reduceFeature0054(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0054(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0054(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0054(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0054([])).toMatch(/empty/);
    expect(summarizeFeature0054(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0054 label="Feature0054 #2" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0054')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0054-filter'), {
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

  it('Feature0055: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0055Entry>(
      (idx, name, score) => ({
        id: (`Feature0055-${idx}`) as Feature0055Id,
        name,
        score,
        variant: 'variant-0055-0' as const,
        meta: { spec: 'spec-0018', pick: 3 },
      }),
      6,
      'spec-0018-0055',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0055(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0055(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0055(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0055(entries, {
          ...initialFeature0055State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0055State;
    state = reduceFeature0055(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0055(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0055(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0055(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0055([])).toMatch(/empty/);
    expect(summarizeFeature0055(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0055 label="Feature0055 #3" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0055')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0055-filter'), {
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

  it('Feature0056: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0056Entry>(
      (idx, name, score) => ({
        id: (`Feature0056-${idx}`) as Feature0056Id,
        name,
        score,
        variant: 'variant-0056-0' as const,
        meta: { spec: 'spec-0018', pick: 4 },
      }),
      6,
      'spec-0018-0056',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0056(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0056(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0056(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0056(entries, {
          ...initialFeature0056State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0056State;
    state = reduceFeature0056(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0056(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0056(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0056(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0056([])).toMatch(/empty/);
    expect(summarizeFeature0056(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0056 label="Feature0056 #4" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0056')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0056-filter'), {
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

  it('Feature0057: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0057Entry>(
      (idx, name, score) => ({
        id: (`Feature0057-${idx}`) as Feature0057Id,
        name,
        score,
        variant: 'variant-0057-0' as const,
        meta: { spec: 'spec-0018', pick: 5 },
      }),
      6,
      'spec-0018-0057',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0057(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0057(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0057(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0057(entries, {
          ...initialFeature0057State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0057State;
    state = reduceFeature0057(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0057(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0057(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0057(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0057([])).toMatch(/empty/);
    expect(summarizeFeature0057(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0057 label="Feature0057 #5" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0057')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0057-filter'), {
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

  it('Feature0058: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0058Entry>(
      (idx, name, score) => ({
        id: (`Feature0058-${idx}`) as Feature0058Id,
        name,
        score,
        variant: 'variant-0058-0' as const,
        meta: { spec: 'spec-0018', pick: 6 },
      }),
      6,
      'spec-0018-0058',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0058(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0058(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0058(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0058(entries, {
          ...initialFeature0058State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0058State;
    state = reduceFeature0058(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0058(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0058(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0058(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0058([])).toMatch(/empty/);
    expect(summarizeFeature0058(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0058 label="Feature0058 #6" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0058')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0058-filter'), {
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

  it('Feature0059: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0059Entry>(
      (idx, name, score) => ({
        id: (`Feature0059-${idx}`) as Feature0059Id,
        name,
        score,
        variant: 'variant-0059-0' as const,
        meta: { spec: 'spec-0018', pick: 7 },
      }),
      6,
      'spec-0018-0059',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0059(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0059(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0059(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0059(entries, {
          ...initialFeature0059State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0059State;
    state = reduceFeature0059(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0059(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0059(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0059(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0059([])).toMatch(/empty/);
    expect(summarizeFeature0059(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0059 label="Feature0059 #7" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0059')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0059-filter'), {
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
