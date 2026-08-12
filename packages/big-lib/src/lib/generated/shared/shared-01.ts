import type { Brand, DeepReadonly, Result } from './kernel.js';

import { ok, err } from './kernel.js';

// Elaborate type surface — esbuild strips these but still has to parse
// every character.
export type Level1 = { tag: 'level-1'; payload: string };

export type Union1 =
  | 'variant-1-0'
  | 'variant-1-1'
  | 'variant-1-2'
  | 'variant-1-3'
  | 'variant-1-4'
  | 'variant-1-5'
  | 'variant-1-6'
  | 'variant-1-7'
  | 'variant-1-8'
  | 'variant-1-9'
  | 'variant-1-10'
  | 'variant-1-11';

export interface Config1 {
  readonly field0: Brand<string, 'F10'> | null;
  readonly field1: Brand<string, 'F11'> | null;
  readonly field2: Brand<string, 'F12'> | null;
  readonly field3: Brand<string, 'F13'> | null;
  readonly field4: Brand<string, 'F14'> | null;
  readonly field5: Brand<string, 'F15'> | null;
  readonly field6: Brand<string, 'F16'> | null;
  readonly field7: Brand<string, 'F17'> | null;
  readonly field8: Brand<string, 'F18'> | null;
  readonly field9: Brand<string, 'F19'> | null;
  readonly field10: Brand<string, 'F110'> | null;
  readonly field11: Brand<string, 'F111'> | null;
  readonly field12: Brand<string, 'F112'> | null;
  readonly field13: Brand<string, 'F113'> | null;
  readonly field14: Brand<string, 'F114'> | null;
  readonly field15: Brand<string, 'F115'> | null;
  readonly field16: Brand<string, 'F116'> | null;
  readonly field17: Brand<string, 'F117'> | null;
  readonly field18: Brand<string, 'F118'> | null;
  readonly field19: Brand<string, 'F119'> | null;
}

export function process1(input: readonly Level1[]): Result<number, string> {
  if (input.length === 0) return err('empty');
  let total = 0;
  for (const item of input) {
    switch (item.tag) {
      case 'level-1':
        total += 1;
        break;
    }
  }
  return ok(total);
}

export const registry1: ReadonlyMap<Union1, Config1> = new Map();

export function helper1_0(x: number): number { return x + 0; }
export function helper1_1(x: number): number { return x + 1; }
export function helper1_2(x: number): number { return x + 2; }
export function helper1_3(x: number): number { return x + 3; }
export function helper1_4(x: number): number { return x + 4; }
export function helper1_5(x: number): number { return x + 5; }
export function helper1_6(x: number): number { return x + 6; }
export function helper1_7(x: number): number { return x + 7; }
