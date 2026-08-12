import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0019,
  reduceFeature0019,
  sortFeature0019,
  summarizeFeature0019,
} from './logic.js';
import {
  initialFeature0019State,
  type Feature0019Entry,
  type Feature0019State,
} from './types.js';

export function useFeature0019(entries: readonly Feature0019Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0019, initialFeature0019State);
  const filtered = useMemo(
    () => filterFeature0019(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0019(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0019(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0019State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
