import type { Entry } from '../../shared/registry.js';

export interface Feature004Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature004State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature004State: Feature004State = {
  selectedId: null,
  filter: '',
};
