import type { Entry } from '../../shared/registry.js';

export interface Feature059Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature059State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature059State: Feature059State = {
  selectedId: null,
  filter: '',
};
