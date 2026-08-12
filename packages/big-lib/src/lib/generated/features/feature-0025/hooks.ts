import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0025,
  reduceFeature0025,
  sortFeature0025,
  summarizeFeature0025,
} from './logic.js';
import {
  initialFeature0025State,
  type Feature0025Entry,
  type Feature0025State,
} from './types.js';

export function useFeature0025(entries: readonly Feature0025Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0025, initialFeature0025State);
  const filtered = useMemo(
    () => filterFeature0025(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0025(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0025(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0025State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
