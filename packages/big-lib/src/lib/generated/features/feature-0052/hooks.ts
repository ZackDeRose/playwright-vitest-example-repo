import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0052,
  reduceFeature0052,
  sortFeature0052,
  summarizeFeature0052,
} from './logic.js';
import {
  initialFeature0052State,
  type Feature0052Entry,
  type Feature0052State,
} from './types.js';

export function useFeature0052(entries: readonly Feature0052Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0052, initialFeature0052State);
  const filtered = useMemo(
    () => filterFeature0052(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0052(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0052(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0052State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
