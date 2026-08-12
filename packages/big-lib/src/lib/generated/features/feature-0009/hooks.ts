import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0009,
  reduceFeature0009,
  sortFeature0009,
  summarizeFeature0009,
} from './logic.js';
import {
  initialFeature0009State,
  type Feature0009Entry,
  type Feature0009State,
} from './types.js';

export function useFeature0009(entries: readonly Feature0009Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0009, initialFeature0009State);
  const filtered = useMemo(
    () => filterFeature0009(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0009(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0009(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0009State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
