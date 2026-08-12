import type { Brand, DeepReadonly, Result } from './kernel.js';
import type { Level7 } from './shared-07.js';
import { ok, err } from './kernel.js';

// Elaborate type surface — esbuild strips these but still has to parse
// every character.
export type Level8 = Level7 | { tag: 'level-8'; depth: 8; nested: DeepReadonly<Record<string, Level7[]>> };

export type Union8 =
  | 'variant-8-0'
  | 'variant-8-1'
  | 'variant-8-2'
  | 'variant-8-3'
  | 'variant-8-4'
  | 'variant-8-5'
  | 'variant-8-6'
  | 'variant-8-7'
  | 'variant-8-8'
  | 'variant-8-9'
  | 'variant-8-10'
  | 'variant-8-11';

export interface Config8 {
  readonly field0: Brand<string, 'F80'> | null;
  readonly field1: Brand<string, 'F81'> | null;
  readonly field2: Brand<string, 'F82'> | null;
  readonly field3: Brand<string, 'F83'> | null;
  readonly field4: Brand<string, 'F84'> | null;
  readonly field5: Brand<string, 'F85'> | null;
  readonly field6: Brand<string, 'F86'> | null;
  readonly field7: Brand<string, 'F87'> | null;
  readonly field8: Brand<string, 'F88'> | null;
  readonly field9: Brand<string, 'F89'> | null;
  readonly field10: Brand<string, 'F810'> | null;
  readonly field11: Brand<string, 'F811'> | null;
  readonly field12: Brand<string, 'F812'> | null;
  readonly field13: Brand<string, 'F813'> | null;
  readonly field14: Brand<string, 'F814'> | null;
  readonly field15: Brand<string, 'F815'> | null;
  readonly field16: Brand<string, 'F816'> | null;
  readonly field17: Brand<string, 'F817'> | null;
  readonly field18: Brand<string, 'F818'> | null;
  readonly field19: Brand<string, 'F819'> | null;
}

export function process8(input: readonly Level8[]): Result<number, string> {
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
      case 'level-8':
        total += 8;
        break;
    }
  }
  return ok(total);
}

export const registry8: ReadonlyMap<Union8, Config8> = new Map();

export function helper8_0(x: number): number { return x + 0; }
export function helper8_1(x: number): number { return x + 8; }
export function helper8_2(x: number): number { return x + 16; }
export function helper8_3(x: number): number { return x + 24; }
export function helper8_4(x: number): number { return x + 32; }
export function helper8_5(x: number): number { return x + 40; }
export function helper8_6(x: number): number { return x + 48; }
export function helper8_7(x: number): number { return x + 56; }
