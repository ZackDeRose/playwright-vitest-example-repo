import type { Entry } from '../../shared/registry.js';

export interface Feature038Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature038State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature038State: Feature038State = {
  selectedId: null,
  filter: '',
};
