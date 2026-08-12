import type { Entry } from '../../shared/registry.js';

export interface Feature024Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature024State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature024State: Feature024State = {
  selectedId: null,
  filter: '',
};
