import type { Entry } from '../../shared/registry.js';

export interface Feature019Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature019State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature019State: Feature019State = {
  selectedId: null,
  filter: '',
};
