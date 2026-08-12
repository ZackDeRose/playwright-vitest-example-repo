import type { Entry } from '../../shared/registry.js';

export interface Feature029Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature029State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature029State: Feature029State = {
  selectedId: null,
  filter: '',
};
