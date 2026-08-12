import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0021,
  reduceFeature0021,
  sortFeature0021,
  summarizeFeature0021,
} from './logic.js';
import {
  initialFeature0021State,
  type Feature0021Entry,
  type Feature0021State,
} from './types.js';

export function useFeature0021(entries: readonly Feature0021Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0021, initialFeature0021State);
  const filtered = useMemo(
    () => filterFeature0021(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0021(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0021(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0021State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
