import type { Entry } from '../../shared/registry.js';

export interface Feature043Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature043State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature043State: Feature043State = {
  selectedId: null,
  filter: '',
};
