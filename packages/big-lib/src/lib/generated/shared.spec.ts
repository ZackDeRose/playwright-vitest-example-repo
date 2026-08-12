import { ok, err, isOk, unwrap } from './shared/kernel.js';
import { process1, registry1, helper1_0, helper1_1, helper1_2, helper1_3, helper1_4, helper1_5, helper1_6, helper1_7 } from './shared/shared-01.js';
import type { Level1 } from './shared/shared-01.js';
import { process2, registry2, helper2_0, helper2_1, helper2_2, helper2_3, helper2_4, helper2_5, helper2_6, helper2_7 } from './shared/shared-02.js';
import type { Level2 } from './shared/shared-02.js';
import { process3, registry3, helper3_0, helper3_1, helper3_2, helper3_3, helper3_4, helper3_5, helper3_6, helper3_7 } from './shared/shared-03.js';
import type { Level3 } from './shared/shared-03.js';
import { process4, registry4, helper4_0, helper4_1, helper4_2, helper4_3, helper4_4, helper4_5, helper4_6, helper4_7 } from './shared/shared-04.js';
import type { Level4 } from './shared/shared-04.js';
import { process5, registry5, helper5_0, helper5_1, helper5_2, helper5_3, helper5_4, helper5_5, helper5_6, helper5_7 } from './shared/shared-05.js';
import type { Level5 } from './shared/shared-05.js';
import { process6, registry6, helper6_0, helper6_1, helper6_2, helper6_3, helper6_4, helper6_5, helper6_6, helper6_7 } from './shared/shared-06.js';
import type { Level6 } from './shared/shared-06.js';
import { process7, registry7, helper7_0, helper7_1, helper7_2, helper7_3, helper7_4, helper7_5, helper7_6, helper7_7 } from './shared/shared-07.js';
import type { Level7 } from './shared/shared-07.js';
import { process8, registry8, helper8_0, helper8_1, helper8_2, helper8_3, helper8_4, helper8_5, helper8_6, helper8_7 } from './shared/shared-08.js';
import type { Level8 } from './shared/shared-08.js';

describe('kernel', () => {
  it('ok / err / isOk / unwrap — both branches', () => {
    const good = ok(42);
    const bad = err(new Error('boom'));

    expect(isOk(good)).toBe(true);
    expect(isOk(bad)).toBe(false);
    expect(unwrap(good)).toBe(42);
    expect(() => unwrap(bad)).toThrow('boom');
  });
});

describe('shared modules', () => {
  it('shared-01: process1 covers every level; helpers; registry', () => {
    const items: Level1[] = [
      { tag: 'level-1', payload: 'p' } as unknown as Level1,
    ];
    const nonEmpty = process1(items);
    expect(nonEmpty.ok).toBe(true);
    if (nonEmpty.ok) expect(nonEmpty.value).toBeGreaterThan(0);

    const empty = process1([]);
    expect(empty.ok).toBe(false);

    expect(registry1.size).toBe(0);

    expect(helper1_0(1)).toBe(1 + 0);
    expect(helper1_1(1)).toBe(1 + 1);
    expect(helper1_2(1)).toBe(1 + 2);
    expect(helper1_3(1)).toBe(1 + 3);
    expect(helper1_4(1)).toBe(1 + 4);
    expect(helper1_5(1)).toBe(1 + 5);
    expect(helper1_6(1)).toBe(1 + 6);
    expect(helper1_7(1)).toBe(1 + 7);
  });

  it('shared-02: process2 covers every level; helpers; registry', () => {
    const items: Level2[] = [
      { tag: 'level-1', payload: 'p' } as unknown as Level2,
      { tag: 'level-2', depth: 2, nested: {} } as unknown as Level2,
    ];
    const nonEmpty = process2(items);
    expect(nonEmpty.ok).toBe(true);
    if (nonEmpty.ok) expect(nonEmpty.value).toBeGreaterThan(0);

    const empty = process2([]);
    expect(empty.ok).toBe(false);

    expect(registry2.size).toBe(0);

    expect(helper2_0(1)).toBe(1 + 0);
    expect(helper2_1(1)).toBe(1 + 2);
    expect(helper2_2(1)).toBe(1 + 4);
    expect(helper2_3(1)).toBe(1 + 6);
    expect(helper2_4(1)).toBe(1 + 8);
    expect(helper2_5(1)).toBe(1 + 10);
    expect(helper2_6(1)).toBe(1 + 12);
    expect(helper2_7(1)).toBe(1 + 14);
  });

  it('shared-03: process3 covers every level; helpers; registry', () => {
    const items: Level3[] = [
      { tag: 'level-1', payload: 'p' } as unknown as Level3,
      { tag: 'level-2', depth: 2, nested: {} } as unknown as Level3,
      { tag: 'level-3', depth: 3, nested: {} } as unknown as Level3,
    ];
    const nonEmpty = process3(items);
    expect(nonEmpty.ok).toBe(true);
    if (nonEmpty.ok) expect(nonEmpty.value).toBeGreaterThan(0);

    const empty = process3([]);
    expect(empty.ok).toBe(false);

    expect(registry3.size).toBe(0);

    expect(helper3_0(1)).toBe(1 + 0);
    expect(helper3_1(1)).toBe(1 + 3);
    expect(helper3_2(1)).toBe(1 + 6);
    expect(helper3_3(1)).toBe(1 + 9);
    expect(helper3_4(1)).toBe(1 + 12);
    expect(helper3_5(1)).toBe(1 + 15);
    expect(helper3_6(1)).toBe(1 + 18);
    expect(helper3_7(1)).toBe(1 + 21);
  });

  it('shared-04: process4 covers every level; helpers; registry', () => {
    const items: Level4[] = [
      { tag: 'level-1', payload: 'p' } as unknown as Level4,
      { tag: 'level-2', depth: 2, nested: {} } as unknown as Level4,
      { tag: 'level-3', depth: 3, nested: {} } as unknown as Level4,
      { tag: 'level-4', depth: 4, nested: {} } as unknown as Level4,
    ];
    const nonEmpty = process4(items);
    expect(nonEmpty.ok).toBe(true);
    if (nonEmpty.ok) expect(nonEmpty.value).toBeGreaterThan(0);

    const empty = process4([]);
    expect(empty.ok).toBe(false);

    expect(registry4.size).toBe(0);

    expect(helper4_0(1)).toBe(1 + 0);
    expect(helper4_1(1)).toBe(1 + 4);
    expect(helper4_2(1)).toBe(1 + 8);
    expect(helper4_3(1)).toBe(1 + 12);
    expect(helper4_4(1)).toBe(1 + 16);
    expect(helper4_5(1)).toBe(1 + 20);
    expect(helper4_6(1)).toBe(1 + 24);
    expect(helper4_7(1)).toBe(1 + 28);
  });

  it('shared-05: process5 covers every level; helpers; registry', () => {
    const items: Level5[] = [
      { tag: 'level-1', payload: 'p' } as unknown as Level5,
      { tag: 'level-2', depth: 2, nested: {} } as unknown as Level5,
      { tag: 'level-3', depth: 3, nested: {} } as unknown as Level5,
      { tag: 'level-4', depth: 4, nested: {} } as unknown as Level5,
      { tag: 'level-5', depth: 5, nested: {} } as unknown as Level5,
    ];
    const nonEmpty = process5(items);
    expect(nonEmpty.ok).toBe(true);
    if (nonEmpty.ok) expect(nonEmpty.value).toBeGreaterThan(0);

    const empty = process5([]);
    expect(empty.ok).toBe(false);

    expect(registry5.size).toBe(0);

    expect(helper5_0(1)).toBe(1 + 0);
    expect(helper5_1(1)).toBe(1 + 5);
    expect(helper5_2(1)).toBe(1 + 10);
    expect(helper5_3(1)).toBe(1 + 15);
    expect(helper5_4(1)).toBe(1 + 20);
    expect(helper5_5(1)).toBe(1 + 25);
    expect(helper5_6(1)).toBe(1 + 30);
    expect(helper5_7(1)).toBe(1 + 35);
  });

  it('shared-06: process6 covers every level; helpers; registry', () => {
    const items: Level6[] = [
      { tag: 'level-1', payload: 'p' } as unknown as Level6,
      { tag: 'level-2', depth: 2, nested: {} } as unknown as Level6,
      { tag: 'level-3', depth: 3, nested: {} } as unknown as Level6,
      { tag: 'level-4', depth: 4, nested: {} } as unknown as Level6,
      { tag: 'level-5', depth: 5, nested: {} } as unknown as Level6,
      { tag: 'level-6', depth: 6, nested: {} } as unknown as Level6,
    ];
    const nonEmpty = process6(items);
    expect(nonEmpty.ok).toBe(true);
    if (nonEmpty.ok) expect(nonEmpty.value).toBeGreaterThan(0);

    const empty = process6([]);
    expect(empty.ok).toBe(false);

    expect(registry6.size).toBe(0);

    expect(helper6_0(1)).toBe(1 + 0);
    expect(helper6_1(1)).toBe(1 + 6);
    expect(helper6_2(1)).toBe(1 + 12);
    expect(helper6_3(1)).toBe(1 + 18);
    expect(helper6_4(1)).toBe(1 + 24);
    expect(helper6_5(1)).toBe(1 + 30);
    expect(helper6_6(1)).toBe(1 + 36);
    expect(helper6_7(1)).toBe(1 + 42);
  });

  it('shared-07: process7 covers every level; helpers; registry', () => {
    const items: Level7[] = [
      { tag: 'level-1', payload: 'p' } as unknown as Level7,
      { tag: 'level-2', depth: 2, nested: {} } as unknown as Level7,
      { tag: 'level-3', depth: 3, nested: {} } as unknown as Level7,
      { tag: 'level-4', depth: 4, nested: {} } as unknown as Level7,
      { tag: 'level-5', depth: 5, nested: {} } as unknown as Level7,
      { tag: 'level-6', depth: 6, nested: {} } as unknown as Level7,
      { tag: 'level-7', depth: 7, nested: {} } as unknown as Level7,
    ];
    const nonEmpty = process7(items);
    expect(nonEmpty.ok).toBe(true);
    if (nonEmpty.ok) expect(nonEmpty.value).toBeGreaterThan(0);

    const empty = process7([]);
    expect(empty.ok).toBe(false);

    expect(registry7.size).toBe(0);

    expect(helper7_0(1)).toBe(1 + 0);
    expect(helper7_1(1)).toBe(1 + 7);
    expect(helper7_2(1)).toBe(1 + 14);
    expect(helper7_3(1)).toBe(1 + 21);
    expect(helper7_4(1)).toBe(1 + 28);
    expect(helper7_5(1)).toBe(1 + 35);
    expect(helper7_6(1)).toBe(1 + 42);
    expect(helper7_7(1)).toBe(1 + 49);
  });

  it('shared-08: process8 covers every level; helpers; registry', () => {
    const items: Level8[] = [
      { tag: 'level-1', payload: 'p' } as unknown as Level8,
      { tag: 'level-2', depth: 2, nested: {} } as unknown as Level8,
      { tag: 'level-3', depth: 3, nested: {} } as unknown as Level8,
      { tag: 'level-4', depth: 4, nested: {} } as unknown as Level8,
      { tag: 'level-5', depth: 5, nested: {} } as unknown as Level8,
      { tag: 'level-6', depth: 6, nested: {} } as unknown as Level8,
      { tag: 'level-7', depth: 7, nested: {} } as unknown as Level8,
      { tag: 'level-8', depth: 8, nested: {} } as unknown as Level8,
    ];
    const nonEmpty = process8(items);
    expect(nonEmpty.ok).toBe(true);
    if (nonEmpty.ok) expect(nonEmpty.value).toBeGreaterThan(0);

    const empty = process8([]);
    expect(empty.ok).toBe(false);

    expect(registry8.size).toBe(0);

    expect(helper8_0(1)).toBe(1 + 0);
    expect(helper8_1(1)).toBe(1 + 8);
    expect(helper8_2(1)).toBe(1 + 16);
    expect(helper8_3(1)).toBe(1 + 24);
    expect(helper8_4(1)).toBe(1 + 32);
    expect(helper8_5(1)).toBe(1 + 40);
    expect(helper8_6(1)).toBe(1 + 48);
    expect(helper8_7(1)).toBe(1 + 56);
  });
});
