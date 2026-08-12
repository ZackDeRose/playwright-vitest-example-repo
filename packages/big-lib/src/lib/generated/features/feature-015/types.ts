import type { Entry } from '../../shared/registry.js';

export interface Feature015Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature015State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature015State: Feature015State = {
  selectedId: null,
  filter: '',
};
