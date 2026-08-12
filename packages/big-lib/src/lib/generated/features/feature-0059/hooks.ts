import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0059,
  reduceFeature0059,
  sortFeature0059,
  summarizeFeature0059,
} from './logic.js';
import {
  initialFeature0059State,
  type Feature0059Entry,
  type Feature0059State,
} from './types.js';

export function useFeature0059(entries: readonly Feature0059Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0059, initialFeature0059State);
  const filtered = useMemo(
    () => filterFeature0059(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0059(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0059(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0059State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
