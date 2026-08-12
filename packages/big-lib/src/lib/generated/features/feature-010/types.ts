import type { Entry } from '../../shared/registry.js';

export interface Feature010Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature010State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature010State: Feature010State = {
  selectedId: null,
  filter: '',
};
