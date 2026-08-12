import type { Entry } from '../../shared/registry.js';

export interface Feature025Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature025State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature025State: Feature025State = {
  selectedId: null,
  filter: '',
};
