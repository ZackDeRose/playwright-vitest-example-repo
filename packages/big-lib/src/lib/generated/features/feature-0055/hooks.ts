import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0055,
  reduceFeature0055,
  sortFeature0055,
  summarizeFeature0055,
} from './logic.js';
import {
  initialFeature0055State,
  type Feature0055Entry,
  type Feature0055State,
} from './types.js';

export function useFeature0055(entries: readonly Feature0055Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0055, initialFeature0055State);
  const filtered = useMemo(
    () => filterFeature0055(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0055(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0055(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0055State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
