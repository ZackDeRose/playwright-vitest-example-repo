import type { Entry } from '../../shared/registry.js';

export interface Feature028Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature028State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature028State: Feature028State = {
  selectedId: null,
  filter: '',
};
