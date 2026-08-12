import type { Entry } from '../../shared/registry.js';

export interface Feature007Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature007State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature007State: Feature007State = {
  selectedId: null,
  filter: '',
};
