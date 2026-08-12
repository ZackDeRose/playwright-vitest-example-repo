import type { Entry } from '../../shared/registry.js';

export interface Feature020Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature020State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature020State: Feature020State = {
  selectedId: null,
  filter: '',
};
