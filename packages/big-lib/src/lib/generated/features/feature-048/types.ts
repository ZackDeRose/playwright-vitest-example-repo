import type { Entry } from '../../shared/registry.js';

export interface Feature048Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature048State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature048State: Feature048State = {
  selectedId: null,
  filter: '',
};
