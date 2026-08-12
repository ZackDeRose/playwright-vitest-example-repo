import type { Entry } from '../../shared/registry.js';

export interface Feature026Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature026State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature026State: Feature026State = {
  selectedId: null,
  filter: '',
};
