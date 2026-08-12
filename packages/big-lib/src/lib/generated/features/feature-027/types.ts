import type { Entry } from '../../shared/registry.js';

export interface Feature027Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature027State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature027State: Feature027State = {
  selectedId: null,
  filter: '',
};
