import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0058,
  reduceFeature0058,
  sortFeature0058,
  summarizeFeature0058,
} from './logic.js';
import {
  initialFeature0058State,
  type Feature0058Entry,
  type Feature0058State,
} from './types.js';

export function useFeature0058(entries: readonly Feature0058Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0058, initialFeature0058State);
  const filtered = useMemo(
    () => filterFeature0058(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0058(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0058(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0058State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
