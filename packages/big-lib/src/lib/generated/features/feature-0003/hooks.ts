import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0003,
  reduceFeature0003,
  sortFeature0003,
  summarizeFeature0003,
} from './logic.js';
import {
  initialFeature0003State,
  type Feature0003Entry,
  type Feature0003State,
} from './types.js';

export function useFeature0003(entries: readonly Feature0003Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0003, initialFeature0003State);
  const filtered = useMemo(
    () => filterFeature0003(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0003(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0003(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0003State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
