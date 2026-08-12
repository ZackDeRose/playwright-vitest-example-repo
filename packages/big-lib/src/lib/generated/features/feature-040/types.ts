import type { Entry } from '../../shared/registry.js';

export interface Feature040Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature040State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature040State: Feature040State = {
  selectedId: null,
  filter: '',
};
