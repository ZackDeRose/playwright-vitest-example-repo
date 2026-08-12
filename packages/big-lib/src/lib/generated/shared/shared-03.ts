import type { Brand, DeepReadonly, Result } from './kernel.js';
import type { Level2 } from './shared-02.js';
import { ok, err } from './kernel.js';

// Elaborate type surface — esbuild strips these but still has to parse
// every character.
export type Level3 = Level2 | { tag: 'level-3'; depth: 3; nested: DeepReadonly<Record<string, Level2[]>> };

export type Union3 =
  | 'variant-3-0'
  | 'variant-3-1'
  | 'variant-3-2'
  | 'variant-3-3'
  | 'variant-3-4'
  | 'variant-3-5'
  | 'variant-3-6'
  | 'variant-3-7'
  | 'variant-3-8'
  | 'variant-3-9'
  | 'variant-3-10'
  | 'variant-3-11';

export interface Config3 {
  readonly field0: Brand<string, 'F30'> | null;
  readonly field1: Brand<string, 'F31'> | null;
  readonly field2: Brand<string, 'F32'> | null;
  readonly field3: Brand<string, 'F33'> | null;
  readonly field4: Brand<string, 'F34'> | null;
  readonly field5: Brand<string, 'F35'> | null;
  readonly field6: Brand<string, 'F36'> | null;
  readonly field7: Brand<string, 'F37'> | null;
  readonly field8: Brand<string, 'F38'> | null;
  readonly field9: Brand<string, 'F39'> | null;
  readonly field10: Brand<string, 'F310'> | null;
  readonly field11: Brand<string, 'F311'> | null;
  readonly field12: Brand<string, 'F312'> | null;
  readonly field13: Brand<string, 'F313'> | null;
  readonly field14: Brand<string, 'F314'> | null;
  readonly field15: Brand<string, 'F315'> | null;
  readonly field16: Brand<string, 'F316'> | null;
  readonly field17: Brand<string, 'F317'> | null;
  readonly field18: Brand<string, 'F318'> | null;
  readonly field19: Brand<string, 'F319'> | null;
}

export function process3(input: readonly Level3[]): Result<number, string> {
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
    }
  }
  return ok(total);
}

export const registry3: ReadonlyMap<Union3, Config3> = new Map();

export function helper3_0(x: number): number { return x + 0; }
export function helper3_1(x: number): number { return x + 3; }
export function helper3_2(x: number): number { return x + 6; }
export function helper3_3(x: number): number { return x + 9; }
export function helper3_4(x: number): number { return x + 12; }
export function helper3_5(x: number): number { return x + 15; }
export function helper3_6(x: number): number { return x + 18; }
export function helper3_7(x: number): number { return x + 21; }
