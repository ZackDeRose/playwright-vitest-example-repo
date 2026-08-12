import type { Entry } from '../../shared/registry.js';

export interface Feature030Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature030State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature030State: Feature030State = {
  selectedId: null,
  filter: '',
};
