import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0046,
  reduceFeature0046,
  sortFeature0046,
  summarizeFeature0046,
} from './logic.js';
import {
  initialFeature0046State,
  type Feature0046Entry,
  type Feature0046State,
} from './types.js';

export function useFeature0046(entries: readonly Feature0046Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0046, initialFeature0046State);
  const filtered = useMemo(
    () => filterFeature0046(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0046(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0046(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0046State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
