import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0024,
  reduceFeature0024,
  sortFeature0024,
  summarizeFeature0024,
} from './logic.js';
import {
  initialFeature0024State,
  type Feature0024Entry,
  type Feature0024State,
} from './types.js';

export function useFeature0024(entries: readonly Feature0024Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0024, initialFeature0024State);
  const filtered = useMemo(
    () => filterFeature0024(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0024(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0024(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0024State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
