import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0012,
  reduceFeature0012,
  sortFeature0012,
  summarizeFeature0012,
} from './logic.js';
import {
  initialFeature0012State,
  type Feature0012Entry,
  type Feature0012State,
} from './types.js';

export function useFeature0012(entries: readonly Feature0012Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0012, initialFeature0012State);
  const filtered = useMemo(
    () => filterFeature0012(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0012(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0012(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0012State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
