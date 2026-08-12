import type { Brand, DeepReadonly, Result } from './kernel.js';
import type { Level1 } from './shared-01.js';
import { ok, err } from './kernel.js';

// Elaborate type surface — esbuild strips these but still has to parse
// every character.
export type Level2 = Level1 | { tag: 'level-2'; depth: 2; nested: DeepReadonly<Record<string, Level1[]>> };

export type Union2 =
  | 'variant-2-0'
  | 'variant-2-1'
  | 'variant-2-2'
  | 'variant-2-3'
  | 'variant-2-4'
  | 'variant-2-5'
  | 'variant-2-6'
  | 'variant-2-7'
  | 'variant-2-8'
  | 'variant-2-9'
  | 'variant-2-10'
  | 'variant-2-11';

export interface Config2 {
  readonly field0: Brand<string, 'F20'> | null;
  readonly field1: Brand<string, 'F21'> | null;
  readonly field2: Brand<string, 'F22'> | null;
  readonly field3: Brand<string, 'F23'> | null;
  readonly field4: Brand<string, 'F24'> | null;
  readonly field5: Brand<string, 'F25'> | null;
  readonly field6: Brand<string, 'F26'> | null;
  readonly field7: Brand<string, 'F27'> | null;
  readonly field8: Brand<string, 'F28'> | null;
  readonly field9: Brand<string, 'F29'> | null;
  readonly field10: Brand<string, 'F210'> | null;
  readonly field11: Brand<string, 'F211'> | null;
  readonly field12: Brand<string, 'F212'> | null;
  readonly field13: Brand<string, 'F213'> | null;
  readonly field14: Brand<string, 'F214'> | null;
  readonly field15: Brand<string, 'F215'> | null;
  readonly field16: Brand<string, 'F216'> | null;
  readonly field17: Brand<string, 'F217'> | null;
  readonly field18: Brand<string, 'F218'> | null;
  readonly field19: Brand<string, 'F219'> | null;
}

export function process2(input: readonly Level2[]): Result<number, string> {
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
    }
  }
  return ok(total);
}

export const registry2: ReadonlyMap<Union2, Config2> = new Map();

export function helper2_0(x: number): number { return x + 0; }
export function helper2_1(x: number): number { return x + 2; }
export function helper2_2(x: number): number { return x + 4; }
export function helper2_3(x: number): number { return x + 6; }
export function helper2_4(x: number): number { return x + 8; }
export function helper2_5(x: number): number { return x + 10; }
export function helper2_6(x: number): number { return x + 12; }
export function helper2_7(x: number): number { return x + 14; }
