import type { Entry } from '../../shared/registry.js';

export interface Feature060Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature060State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature060State: Feature060State = {
  selectedId: null,
  filter: '',
};
