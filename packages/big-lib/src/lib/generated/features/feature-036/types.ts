import type { Entry } from '../../shared/registry.js';

export interface Feature036Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature036State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature036State: Feature036State = {
  selectedId: null,
  filter: '',
};
