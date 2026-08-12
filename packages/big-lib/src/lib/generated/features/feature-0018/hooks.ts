import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0018,
  reduceFeature0018,
  sortFeature0018,
  summarizeFeature0018,
} from './logic.js';
import {
  initialFeature0018State,
  type Feature0018Entry,
  type Feature0018State,
} from './types.js';

export function useFeature0018(entries: readonly Feature0018Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0018, initialFeature0018State);
  const filtered = useMemo(
    () => filterFeature0018(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0018(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0018(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0018State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
