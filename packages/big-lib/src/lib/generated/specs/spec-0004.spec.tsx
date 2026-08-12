import { fireEvent, render, screen, cleanup } from '@testing-library/react';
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
import {
  Feature0012,
  filterFeature0012,
  sortFeature0012,
  reduceFeature0012,
  summarizeFeature0012,
  initialFeature0012State,
} from '../features/feature-0012/index.js';
import type { Feature0012Entry, Feature0012Id } from '../features/feature-0012/types.js';
import {
  Feature0013,
  filterFeature0013,
  sortFeature0013,
  reduceFeature0013,
  summarizeFeature0013,
  initialFeature0013State,
} from '../features/feature-0013/index.js';
import type { Feature0013Entry, Feature0013Id } from '../features/feature-0013/types.js';
import {
  Feature0014,
  filterFeature0014,
  sortFeature0014,
  reduceFeature0014,
  summarizeFeature0014,
  initialFeature0014State,
} from '../features/feature-0014/index.js';
import type { Feature0014Entry, Feature0014Id } from '../features/feature-0014/types.js';
import {
  Feature0015,
  filterFeature0015,
  sortFeature0015,
  reduceFeature0015,
  summarizeFeature0015,
  initialFeature0015State,
} from '../features/feature-0015/index.js';
import type { Feature0015Entry, Feature0015Id } from '../features/feature-0015/types.js';
import {
  Feature0016,
  filterFeature0016,
  sortFeature0016,
  reduceFeature0016,
  summarizeFeature0016,
  initialFeature0016State,
} from '../features/feature-0016/index.js';
import type { Feature0016Entry, Feature0016Id } from '../features/feature-0016/types.js';
import {
  Feature0017,
  filterFeature0017,
  sortFeature0017,
  reduceFeature0017,
  summarizeFeature0017,
  initialFeature0017State,
} from '../features/feature-0017/index.js';
import type { Feature0017Entry, Feature0017Id } from '../features/feature-0017/types.js';
import { seedEntries } from '../test-helpers.js';

afterEach(() => cleanup());

describe('spec-0004', () => {
  it('Feature0010: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0010Entry>(
      (idx, name, score) => ({
        id: (`Feature0010-${idx}`) as Feature0010Id,
        name,
        score,
        variant: 'variant-0010-0' as const,
        meta: { spec: 'spec-0004', pick: 0 },
      }),
      6,
      'spec-0004-0010',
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
    render(<Feature0010 label="Feature0010 #0" entries={entries} onSelect={onSelect} />);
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
        meta: { spec: 'spec-0004', pick: 1 },
      }),
      6,
      'spec-0004-0011',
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
    render(<Feature0011 label="Feature0011 #1" entries={entries} onSelect={onSelect} />);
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

  it('Feature0012: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0012Entry>(
      (idx, name, score) => ({
        id: (`Feature0012-${idx}`) as Feature0012Id,
        name,
        score,
        variant: 'variant-0012-0' as const,
        meta: { spec: 'spec-0004', pick: 2 },
      }),
      6,
      'spec-0004-0012',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0012(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0012(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0012(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0012(entries, {
          ...initialFeature0012State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0012State;
    state = reduceFeature0012(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0012(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0012(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0012(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0012([])).toMatch(/empty/);
    expect(summarizeFeature0012(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0012 label="Feature0012 #2" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0012')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0012-filter'), {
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

  it('Feature0013: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0013Entry>(
      (idx, name, score) => ({
        id: (`Feature0013-${idx}`) as Feature0013Id,
        name,
        score,
        variant: 'variant-0013-0' as const,
        meta: { spec: 'spec-0004', pick: 3 },
      }),
      6,
      'spec-0004-0013',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0013(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0013(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0013(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0013(entries, {
          ...initialFeature0013State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0013State;
    state = reduceFeature0013(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0013(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0013(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0013(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0013([])).toMatch(/empty/);
    expect(summarizeFeature0013(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0013 label="Feature0013 #3" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0013')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0013-filter'), {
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

  it('Feature0014: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0014Entry>(
      (idx, name, score) => ({
        id: (`Feature0014-${idx}`) as Feature0014Id,
        name,
        score,
        variant: 'variant-0014-0' as const,
        meta: { spec: 'spec-0004', pick: 4 },
      }),
      6,
      'spec-0004-0014',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0014(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0014(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0014(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0014(entries, {
          ...initialFeature0014State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0014State;
    state = reduceFeature0014(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0014(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0014(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0014(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0014([])).toMatch(/empty/);
    expect(summarizeFeature0014(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0014 label="Feature0014 #4" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0014')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0014-filter'), {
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

  it('Feature0015: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0015Entry>(
      (idx, name, score) => ({
        id: (`Feature0015-${idx}`) as Feature0015Id,
        name,
        score,
        variant: 'variant-0015-0' as const,
        meta: { spec: 'spec-0004', pick: 5 },
      }),
      6,
      'spec-0004-0015',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0015(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0015(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0015(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0015(entries, {
          ...initialFeature0015State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0015State;
    state = reduceFeature0015(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0015(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0015(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0015(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0015([])).toMatch(/empty/);
    expect(summarizeFeature0015(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0015 label="Feature0015 #5" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0015')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0015-filter'), {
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

  it('Feature0016: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0016Entry>(
      (idx, name, score) => ({
        id: (`Feature0016-${idx}`) as Feature0016Id,
        name,
        score,
        variant: 'variant-0016-0' as const,
        meta: { spec: 'spec-0004', pick: 6 },
      }),
      6,
      'spec-0004-0016',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0016(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0016(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0016(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0016(entries, {
          ...initialFeature0016State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0016State;
    state = reduceFeature0016(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0016(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0016(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0016(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0016([])).toMatch(/empty/);
    expect(summarizeFeature0016(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0016 label="Feature0016 #6" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0016')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0016-filter'), {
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

  it('Feature0017: filter, sort, reduce, click, summarize', () => {
    const entries = seedEntries<Feature0017Entry>(
      (idx, name, score) => ({
        id: (`Feature0017-${idx}`) as Feature0017Id,
        name,
        score,
        variant: 'variant-0017-0' as const,
        meta: { spec: 'spec-0004', pick: 7 },
      }),
      6,
      'spec-0004-0017',
    );

    // logic: filter — hits both no-needle and matching branches
    expect(filterFeature0017(entries, '')).toHaveLength(entries.length);
    expect(filterFeature0017(entries, 'entry')).toHaveLength(entries.length);
    expect(filterFeature0017(entries, 'nomatch__')).toHaveLength(0);

    // logic: sort — every key × direction, plus an equal-key case to hit the =0 branch
    for (const sortBy of ['name', 'score', 'variant'] as const) {
      for (const sortDir of ['asc', 'desc'] as const) {
        const s = sortFeature0017(entries, {
          ...initialFeature0017State,
          sortBy,
          sortDir,
        });
        expect(s).toHaveLength(entries.length);
      }
    }

    // logic: reduce — every action variant
    let state = initialFeature0017State;
    state = reduceFeature0017(state, { type: 'filter', value: 'x' });
    expect(state.filter).toBe('x');
    state = reduceFeature0017(state, { type: 'select', id: entries[0].id });
    expect(state.selectedId).toBe(entries[0].id);
    state = reduceFeature0017(state, { type: 'sort', by: 'score', dir: 'desc' });
    expect(state.sortBy).toBe('score');
    state = reduceFeature0017(state, {
      type: 'push-level',
      level: { tag: 'level-1', payload: 'x' },
    });
    expect(state.levels).toHaveLength(1);

    // logic: summarize — both empty and non-empty branches
    expect(summarizeFeature0017([])).toMatch(/empty/);
    expect(summarizeFeature0017(entries)).toMatch(/entries/);

    // component + hooks: render + filter change + click (fires onSelect via
    // handlePick → select). Clicking exercises the row helper components
    // 0..(4*LOC_MULT - 1) via visible[index % N].
    const onSelect = vi.fn();
    render(<Feature0017 label="Feature0017 #7" entries={entries} onSelect={onSelect} />);
    expect(screen.getByTestId('feature-0017')).toBeInTheDocument();
    fireEvent.change(screen.getByTestId('feature-0017-filter'), {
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
