import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0031,
  reduceFeature0031,
  sortFeature0031,
  summarizeFeature0031,
} from './logic.js';
import {
  initialFeature0031State,
  type Feature0031Entry,
  type Feature0031State,
} from './types.js';

export function useFeature0031(entries: readonly Feature0031Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0031, initialFeature0031State);
  const filtered = useMemo(
    () => filterFeature0031(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0031(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0031(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0031State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
