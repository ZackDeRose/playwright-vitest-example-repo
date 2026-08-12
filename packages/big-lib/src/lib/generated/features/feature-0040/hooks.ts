import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0040,
  reduceFeature0040,
  sortFeature0040,
  summarizeFeature0040,
} from './logic.js';
import {
  initialFeature0040State,
  type Feature0040Entry,
  type Feature0040State,
} from './types.js';

export function useFeature0040(entries: readonly Feature0040Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0040, initialFeature0040State);
  const filtered = useMemo(
    () => filterFeature0040(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0040(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0040(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0040State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
