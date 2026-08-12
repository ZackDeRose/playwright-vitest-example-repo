import type { Entry } from '../../shared/registry.js';

export interface Feature045Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature045State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature045State: Feature045State = {
  selectedId: null,
  filter: '',
};
