import type { Entry } from '../../shared/registry.js';

export interface Feature023Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature023State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature023State: Feature023State = {
  selectedId: null,
  filter: '',
};
