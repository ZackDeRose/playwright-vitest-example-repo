import type { Entry } from '../../shared/registry.js';

export interface Feature008Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature008State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature008State: Feature008State = {
  selectedId: null,
  filter: '',
};
