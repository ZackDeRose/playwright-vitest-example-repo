import type { Brand, DeepReadonly, Result } from './kernel.js';
import type { Level4 } from './shared-04.js';
import { ok, err } from './kernel.js';

// Elaborate type surface — esbuild strips these but still has to parse
// every character.
export type Level5 = Level4 | { tag: 'level-5'; depth: 5; nested: DeepReadonly<Record<string, Level4[]>> };

export type Union5 =
  | 'variant-5-0'
  | 'variant-5-1'
  | 'variant-5-2'
  | 'variant-5-3'
  | 'variant-5-4'
  | 'variant-5-5'
  | 'variant-5-6'
  | 'variant-5-7'
  | 'variant-5-8'
  | 'variant-5-9'
  | 'variant-5-10'
  | 'variant-5-11';

export interface Config5 {
  readonly field0: Brand<string, 'F50'> | null;
  readonly field1: Brand<string, 'F51'> | null;
  readonly field2: Brand<string, 'F52'> | null;
  readonly field3: Brand<string, 'F53'> | null;
  readonly field4: Brand<string, 'F54'> | null;
  readonly field5: Brand<string, 'F55'> | null;
  readonly field6: Brand<string, 'F56'> | null;
  readonly field7: Brand<string, 'F57'> | null;
  readonly field8: Brand<string, 'F58'> | null;
  readonly field9: Brand<string, 'F59'> | null;
  readonly field10: Brand<string, 'F510'> | null;
  readonly field11: Brand<string, 'F511'> | null;
  readonly field12: Brand<string, 'F512'> | null;
  readonly field13: Brand<string, 'F513'> | null;
  readonly field14: Brand<string, 'F514'> | null;
  readonly field15: Brand<string, 'F515'> | null;
  readonly field16: Brand<string, 'F516'> | null;
  readonly field17: Brand<string, 'F517'> | null;
  readonly field18: Brand<string, 'F518'> | null;
  readonly field19: Brand<string, 'F519'> | null;
}

export function process5(input: readonly Level5[]): Result<number, string> {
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
      case 'level-5':
        total += 5;
        break;
    }
  }
  return ok(total);
}

export const registry5: ReadonlyMap<Union5, Config5> = new Map();

export function helper5_0(x: number): number { return x + 0; }
export function helper5_1(x: number): number { return x + 5; }
export function helper5_2(x: number): number { return x + 10; }
export function helper5_3(x: number): number { return x + 15; }
export function helper5_4(x: number): number { return x + 20; }
export function helper5_5(x: number): number { return x + 25; }
export function helper5_6(x: number): number { return x + 30; }
export function helper5_7(x: number): number { return x + 35; }
