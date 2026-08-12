import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0006,
  reduceFeature0006,
  sortFeature0006,
  summarizeFeature0006,
} from './logic.js';
import {
  initialFeature0006State,
  type Feature0006Entry,
  type Feature0006State,
} from './types.js';

export function useFeature0006(entries: readonly Feature0006Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0006, initialFeature0006State);
  const filtered = useMemo(
    () => filterFeature0006(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0006(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0006(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0006State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
