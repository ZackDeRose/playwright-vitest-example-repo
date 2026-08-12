import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0011,
  reduceFeature0011,
  sortFeature0011,
  summarizeFeature0011,
} from './logic.js';
import {
  initialFeature0011State,
  type Feature0011Entry,
  type Feature0011State,
} from './types.js';

export function useFeature0011(entries: readonly Feature0011Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0011, initialFeature0011State);
  const filtered = useMemo(
    () => filterFeature0011(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0011(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0011(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0011State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
