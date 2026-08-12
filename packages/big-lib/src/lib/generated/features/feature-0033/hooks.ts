import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0033,
  reduceFeature0033,
  sortFeature0033,
  summarizeFeature0033,
} from './logic.js';
import {
  initialFeature0033State,
  type Feature0033Entry,
  type Feature0033State,
} from './types.js';

export function useFeature0033(entries: readonly Feature0033Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0033, initialFeature0033State);
  const filtered = useMemo(
    () => filterFeature0033(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0033(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0033(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0033State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
