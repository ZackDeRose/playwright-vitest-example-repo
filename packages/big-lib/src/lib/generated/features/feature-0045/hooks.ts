import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0045,
  reduceFeature0045,
  sortFeature0045,
  summarizeFeature0045,
} from './logic.js';
import {
  initialFeature0045State,
  type Feature0045Entry,
  type Feature0045State,
} from './types.js';

export function useFeature0045(entries: readonly Feature0045Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0045, initialFeature0045State);
  const filtered = useMemo(
    () => filterFeature0045(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0045(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0045(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0045State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
