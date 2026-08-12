import type { Entry } from '../../shared/registry.js';

export interface Feature044Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature044State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature044State: Feature044State = {
  selectedId: null,
  filter: '',
};
