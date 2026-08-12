import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0047,
  reduceFeature0047,
  sortFeature0047,
  summarizeFeature0047,
} from './logic.js';
import {
  initialFeature0047State,
  type Feature0047Entry,
  type Feature0047State,
} from './types.js';

export function useFeature0047(entries: readonly Feature0047Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0047, initialFeature0047State);
  const filtered = useMemo(
    () => filterFeature0047(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0047(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0047(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0047State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
