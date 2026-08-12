import type { Entry } from '../../shared/registry.js';

export interface Feature054Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature054State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature054State: Feature054State = {
  selectedId: null,
  filter: '',
};
