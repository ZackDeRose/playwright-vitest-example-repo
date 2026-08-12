import type { Brand, DeepReadonly, Result } from './kernel.js';
import type { Level5 } from './shared-05.js';
import { ok, err } from './kernel.js';

// Elaborate type surface — esbuild strips these but still has to parse
// every character.
export type Level6 = Level5 | { tag: 'level-6'; depth: 6; nested: DeepReadonly<Record<string, Level5[]>> };

export type Union6 =
  | 'variant-6-0'
  | 'variant-6-1'
  | 'variant-6-2'
  | 'variant-6-3'
  | 'variant-6-4'
  | 'variant-6-5'
  | 'variant-6-6'
  | 'variant-6-7'
  | 'variant-6-8'
  | 'variant-6-9'
  | 'variant-6-10'
  | 'variant-6-11';

export interface Config6 {
  readonly field0: Brand<string, 'F60'> | null;
  readonly field1: Brand<string, 'F61'> | null;
  readonly field2: Brand<string, 'F62'> | null;
  readonly field3: Brand<string, 'F63'> | null;
  readonly field4: Brand<string, 'F64'> | null;
  readonly field5: Brand<string, 'F65'> | null;
  readonly field6: Brand<string, 'F66'> | null;
  readonly field7: Brand<string, 'F67'> | null;
  readonly field8: Brand<string, 'F68'> | null;
  readonly field9: Brand<string, 'F69'> | null;
  readonly field10: Brand<string, 'F610'> | null;
  readonly field11: Brand<string, 'F611'> | null;
  readonly field12: Brand<string, 'F612'> | null;
  readonly field13: Brand<string, 'F613'> | null;
  readonly field14: Brand<string, 'F614'> | null;
  readonly field15: Brand<string, 'F615'> | null;
  readonly field16: Brand<string, 'F616'> | null;
  readonly field17: Brand<string, 'F617'> | null;
  readonly field18: Brand<string, 'F618'> | null;
  readonly field19: Brand<string, 'F619'> | null;
}

export function process6(input: readonly Level6[]): Result<number, string> {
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
    }
  }
  return ok(total);
}

export const registry6: ReadonlyMap<Union6, Config6> = new Map();

export function helper6_0(x: number): number { return x + 0; }
export function helper6_1(x: number): number { return x + 6; }
export function helper6_2(x: number): number { return x + 12; }
export function helper6_3(x: number): number { return x + 18; }
export function helper6_4(x: number): number { return x + 24; }
export function helper6_5(x: number): number { return x + 30; }
export function helper6_6(x: number): number { return x + 36; }
export function helper6_7(x: number): number { return x + 42; }
