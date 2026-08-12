import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0048,
  reduceFeature0048,
  sortFeature0048,
  summarizeFeature0048,
} from './logic.js';
import {
  initialFeature0048State,
  type Feature0048Entry,
  type Feature0048State,
} from './types.js';

export function useFeature0048(entries: readonly Feature0048Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0048, initialFeature0048State);
  const filtered = useMemo(
    () => filterFeature0048(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0048(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0048(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0048State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
