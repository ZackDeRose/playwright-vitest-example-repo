import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0043,
  reduceFeature0043,
  sortFeature0043,
  summarizeFeature0043,
} from './logic.js';
import {
  initialFeature0043State,
  type Feature0043Entry,
  type Feature0043State,
} from './types.js';

export function useFeature0043(entries: readonly Feature0043Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0043, initialFeature0043State);
  const filtered = useMemo(
    () => filterFeature0043(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0043(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0043(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0043State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
