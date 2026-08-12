import type { Entry } from '../../shared/registry.js';

export interface Feature016Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature016State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature016State: Feature016State = {
  selectedId: null,
  filter: '',
};
