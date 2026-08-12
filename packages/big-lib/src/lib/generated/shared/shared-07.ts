import type { Brand, DeepReadonly, Result } from './kernel.js';
import type { Level6 } from './shared-06.js';
import { ok, err } from './kernel.js';

// Elaborate type surface — esbuild strips these but still has to parse
// every character.
export type Level7 = Level6 | { tag: 'level-7'; depth: 7; nested: DeepReadonly<Record<string, Level6[]>> };

export type Union7 =
  | 'variant-7-0'
  | 'variant-7-1'
  | 'variant-7-2'
  | 'variant-7-3'
  | 'variant-7-4'
  | 'variant-7-5'
  | 'variant-7-6'
  | 'variant-7-7'
  | 'variant-7-8'
  | 'variant-7-9'
  | 'variant-7-10'
  | 'variant-7-11';

export interface Config7 {
  readonly field0: Brand<string, 'F70'> | null;
  readonly field1: Brand<string, 'F71'> | null;
  readonly field2: Brand<string, 'F72'> | null;
  readonly field3: Brand<string, 'F73'> | null;
  readonly field4: Brand<string, 'F74'> | null;
  readonly field5: Brand<string, 'F75'> | null;
  readonly field6: Brand<string, 'F76'> | null;
  readonly field7: Brand<string, 'F77'> | null;
  readonly field8: Brand<string, 'F78'> | null;
  readonly field9: Brand<string, 'F79'> | null;
  readonly field10: Brand<string, 'F710'> | null;
  readonly field11: Brand<string, 'F711'> | null;
  readonly field12: Brand<string, 'F712'> | null;
  readonly field13: Brand<string, 'F713'> | null;
  readonly field14: Brand<string, 'F714'> | null;
  readonly field15: Brand<string, 'F715'> | null;
  readonly field16: Brand<string, 'F716'> | null;
  readonly field17: Brand<string, 'F717'> | null;
  readonly field18: Brand<string, 'F718'> | null;
  readonly field19: Brand<string, 'F719'> | null;
}

export function process7(input: readonly Level7[]): Result<number, string> {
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
      case 'level-6':
        total += 6;
        break;
      case 'level-7':
        total += 7;
        break;
    }
  }
  return ok(total);
}

export const registry7: ReadonlyMap<Union7, Config7> = new Map();

export function helper7_0(x: number): number { return x + 0; }
export function helper7_1(x: number): number { return x + 7; }
export function helper7_2(x: number): number { return x + 14; }
export function helper7_3(x: number): number { return x + 21; }
export function helper7_4(x: number): number { return x + 28; }
export function helper7_5(x: number): number { return x + 35; }
export function helper7_6(x: number): number { return x + 42; }
export function helper7_7(x: number): number { return x + 49; }
