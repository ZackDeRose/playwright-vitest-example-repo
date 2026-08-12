import type { Entry } from '../../shared/registry.js';

export interface Feature017Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature017State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature017State: Feature017State = {
  selectedId: null,
  filter: '',
};
