import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0042,
  reduceFeature0042,
  sortFeature0042,
  summarizeFeature0042,
} from './logic.js';
import {
  initialFeature0042State,
  type Feature0042Entry,
  type Feature0042State,
} from './types.js';

export function useFeature0042(entries: readonly Feature0042Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0042, initialFeature0042State);
  const filtered = useMemo(
    () => filterFeature0042(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0042(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0042(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0042State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
