import type { Entry } from '../../shared/registry.js';

export interface Feature012Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature012State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature012State: Feature012State = {
  selectedId: null,
  filter: '',
};
