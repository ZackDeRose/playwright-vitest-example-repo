import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0038,
  reduceFeature0038,
  sortFeature0038,
  summarizeFeature0038,
} from './logic.js';
import {
  initialFeature0038State,
  type Feature0038Entry,
  type Feature0038State,
} from './types.js';

export function useFeature0038(entries: readonly Feature0038Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0038, initialFeature0038State);
  const filtered = useMemo(
    () => filterFeature0038(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0038(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0038(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0038State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
