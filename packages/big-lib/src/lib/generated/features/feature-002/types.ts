import type { Entry } from '../../shared/registry.js';

export interface Feature002Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature002State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature002State: Feature002State = {
  selectedId: null,
  filter: '',
};
