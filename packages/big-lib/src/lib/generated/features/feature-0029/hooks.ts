import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0029,
  reduceFeature0029,
  sortFeature0029,
  summarizeFeature0029,
} from './logic.js';
import {
  initialFeature0029State,
  type Feature0029Entry,
  type Feature0029State,
} from './types.js';

export function useFeature0029(entries: readonly Feature0029Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0029, initialFeature0029State);
  const filtered = useMemo(
    () => filterFeature0029(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0029(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0029(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0029State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
