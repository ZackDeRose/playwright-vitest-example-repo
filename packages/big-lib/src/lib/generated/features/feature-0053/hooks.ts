import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0053,
  reduceFeature0053,
  sortFeature0053,
  summarizeFeature0053,
} from './logic.js';
import {
  initialFeature0053State,
  type Feature0053Entry,
  type Feature0053State,
} from './types.js';

export function useFeature0053(entries: readonly Feature0053Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0053, initialFeature0053State);
  const filtered = useMemo(
    () => filterFeature0053(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0053(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0053(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0053State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
