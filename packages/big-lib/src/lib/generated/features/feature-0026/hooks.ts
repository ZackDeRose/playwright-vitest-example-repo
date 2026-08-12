import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0026,
  reduceFeature0026,
  sortFeature0026,
  summarizeFeature0026,
} from './logic.js';
import {
  initialFeature0026State,
  type Feature0026Entry,
  type Feature0026State,
} from './types.js';

export function useFeature0026(entries: readonly Feature0026Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0026, initialFeature0026State);
  const filtered = useMemo(
    () => filterFeature0026(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0026(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0026(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0026State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
