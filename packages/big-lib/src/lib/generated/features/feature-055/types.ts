import type { Entry } from '../../shared/registry.js';

export interface Feature055Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature055State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature055State: Feature055State = {
  selectedId: null,
  filter: '',
};
