import type { Entry } from '../../shared/registry.js';

export interface Feature018Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature018State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature018State: Feature018State = {
  selectedId: null,
  filter: '',
};
