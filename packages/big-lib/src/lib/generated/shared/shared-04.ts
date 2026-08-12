import type { Brand, DeepReadonly, Result } from './kernel.js';
import type { Level3 } from './shared-03.js';
import { ok, err } from './kernel.js';

// Elaborate type surface — esbuild strips these but still has to parse
// every character.
export type Level4 = Level3 | { tag: 'level-4'; depth: 4; nested: DeepReadonly<Record<string, Level3[]>> };

export type Union4 =
  | 'variant-4-0'
  | 'variant-4-1'
  | 'variant-4-2'
  | 'variant-4-3'
  | 'variant-4-4'
  | 'variant-4-5'
  | 'variant-4-6'
  | 'variant-4-7'
  | 'variant-4-8'
  | 'variant-4-9'
  | 'variant-4-10'
  | 'variant-4-11';

export interface Config4 {
  readonly field0: Brand<string, 'F40'> | null;
  readonly field1: Brand<string, 'F41'> | null;
  readonly field2: Brand<string, 'F42'> | null;
  readonly field3: Brand<string, 'F43'> | null;
  readonly field4: Brand<string, 'F44'> | null;
  readonly field5: Brand<string, 'F45'> | null;
  readonly field6: Brand<string, 'F46'> | null;
  readonly field7: Brand<string, 'F47'> | null;
  readonly field8: Brand<string, 'F48'> | null;
  readonly field9: Brand<string, 'F49'> | null;
  readonly field10: Brand<string, 'F410'> | null;
  readonly field11: Brand<string, 'F411'> | null;
  readonly field12: Brand<string, 'F412'> | null;
  readonly field13: Brand<string, 'F413'> | null;
  readonly field14: Brand<string, 'F414'> | null;
  readonly field15: Brand<string, 'F415'> | null;
  readonly field16: Brand<string, 'F416'> | null;
  readonly field17: Brand<string, 'F417'> | null;
  readonly field18: Brand<string, 'F418'> | null;
  readonly field19: Brand<string, 'F419'> | null;
}

export function process4(input: readonly Level4[]): Result<number, string> {
  if (input.length === 0) return err('empty');
  let total = 0;
  for (const item of input) {
    switch (item.tag) {
      case 'level-1':
        total += 1;
        break;
      case 'level-2':
        total += 2;
        break;
      case 'level-3':
        total += 3;
        break;
      case 'level-4':
        total += 4;
        break;
    }
  }
  return ok(total);
}

export const registry4: ReadonlyMap<Union4, Config4> = new Map();

export function helper4_0(x: number): number { return x + 0; }
export function helper4_1(x: number): number { return x + 4; }
export function helper4_2(x: number): number { return x + 8; }
export function helper4_3(x: number): number { return x + 12; }
export function helper4_4(x: number): number { return x + 16; }
export function helper4_5(x: number): number { return x + 20; }
export function helper4_6(x: number): number { return x + 24; }
export function helper4_7(x: number): number { return x + 28; }
