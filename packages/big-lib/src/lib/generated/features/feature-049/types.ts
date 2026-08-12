import type { Entry } from '../../shared/registry.js';

export interface Feature049Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature049State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature049State: Feature049State = {
  selectedId: null,
  filter: '',
};
