import type { Entry } from '../../shared/registry.js';

export interface Feature021Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature021State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature021State: Feature021State = {
  selectedId: null,
  filter: '',
};
