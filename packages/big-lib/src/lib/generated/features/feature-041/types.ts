import type { Entry } from '../../shared/registry.js';

export interface Feature041Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature041State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature041State: Feature041State = {
  selectedId: null,
  filter: '',
};
