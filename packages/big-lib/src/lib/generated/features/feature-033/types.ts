import type { Entry } from '../../shared/registry.js';

export interface Feature033Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature033State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature033State: Feature033State = {
  selectedId: null,
  filter: '',
};
