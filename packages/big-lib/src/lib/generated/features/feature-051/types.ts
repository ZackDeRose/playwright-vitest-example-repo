import type { Entry } from '../../shared/registry.js';

export interface Feature051Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature051State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature051State: Feature051State = {
  selectedId: null,
  filter: '',
};
