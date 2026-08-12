import type { Entry } from '../../shared/registry.js';

export interface Feature032Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature032State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature032State: Feature032State = {
  selectedId: null,
  filter: '',
};
