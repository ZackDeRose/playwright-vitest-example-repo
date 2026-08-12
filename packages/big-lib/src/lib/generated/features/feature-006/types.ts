import type { Entry } from '../../shared/registry.js';

export interface Feature006Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature006State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature006State: Feature006State = {
  selectedId: null,
  filter: '',
};
