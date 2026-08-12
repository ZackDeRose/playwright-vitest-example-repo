import type { Entry } from '../../shared/registry.js';

export interface Feature046Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature046State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature046State: Feature046State = {
  selectedId: null,
  filter: '',
};
