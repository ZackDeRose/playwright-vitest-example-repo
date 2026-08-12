import type { Entry } from '../../shared/registry.js';

export interface Feature057Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature057State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature057State: Feature057State = {
  selectedId: null,
  filter: '',
};
