import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0049,
  reduceFeature0049,
  sortFeature0049,
  summarizeFeature0049,
} from './logic.js';
import {
  initialFeature0049State,
  type Feature0049Entry,
  type Feature0049State,
} from './types.js';

export function useFeature0049(entries: readonly Feature0049Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0049, initialFeature0049State);
  const filtered = useMemo(
    () => filterFeature0049(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0049(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0049(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0049State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
