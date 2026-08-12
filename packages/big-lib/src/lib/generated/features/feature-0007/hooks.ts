import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0007,
  reduceFeature0007,
  sortFeature0007,
  summarizeFeature0007,
} from './logic.js';
import {
  initialFeature0007State,
  type Feature0007Entry,
  type Feature0007State,
} from './types.js';

export function useFeature0007(entries: readonly Feature0007Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0007, initialFeature0007State);
  const filtered = useMemo(
    () => filterFeature0007(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0007(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0007(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0007State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
