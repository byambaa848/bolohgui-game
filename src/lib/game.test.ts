import { describe, it, expect } from 'vitest';
import { SCENARIOS } from '../data/scenarios';
import { BONUS } from '../data/bonus';
import { CUSTOMS } from '../data/customs';
import {
  Answers, earnedAchievements, isCorrect, makeOptionOrder, orderedOptions, publicUrl,
  rankFor, scoreOf, shareText, shuffle,
} from './game';

const perfect = (): Answers =>
  Object.fromEntries(SCENARIOS.map((s) => [s.id, s.options.find((o) => o.correct)!.id]));
const allWrong = (): Answers =>
  Object.fromEntries(SCENARIOS.map((s) => [s.id, s.options.find((o) => !o.correct)!.id]));

describe('data integrity', () => {
  it('has 10 core and 7 bonus scenarios', () => {
    expect(SCENARIOS).toHaveLength(10);
    expect(BONUS).toHaveLength(7);
  });
  it('has exactly one correct, 3 options and a page for each', () => {
    for (const s of [...SCENARIOS, ...BONUS]) {
      expect(s.options).toHaveLength(3);
      expect(s.options.filter((o) => o.correct)).toHaveLength(1);
      expect(s.page).toMatch(/^\d+(, ?\d+|-\d+)?$/);
      expect(new Set(s.options.map((o) => o.id)).size).toBe(3);
    }
  });
  it('core correct answers match the brief', () => {
    const expected = ['q1b', 'q2c', 'q3a', 'q4b', 'q5c', 'q6b', 'q7a', 'q8c', 'q9b', 'q10a'];
    expect(SCENARIOS.map((s) => s.options.find((o) => o.correct)!.id)).toEqual(expected);
  });
  it('PDF pages match the brief', () => {
    expect(SCENARIOS.map((s) => s.page)).toEqual(['7', '17', '6-7', '8', '45', '24', '69, 83', '52', '43', '62']);
  });
  it('library covers every scenario', () => {
    expect(CUSTOMS).toHaveLength(17);
    expect(CUSTOMS.every((c) => c.avoided && c.bookSays && c.categories.length)).toBe(true);
  });
  it('answer lengths are roughly balanced (correct is not the longest by a wide margin)', () => {
    for (const s of SCENARIOS) {
      const c = s.options.find((o) => o.correct)!.text.length;
      const maxOther = Math.max(...s.options.filter((o) => !o.correct).map((o) => o.text.length));
      expect(c).toBeLessThanOrEqual(maxOther * 1.4);
    }
  });
});

describe('scoring', () => {
  it('perfect = 10, all wrong = 0, mixed counted once each', () => {
    expect(scoreOf(SCENARIOS, perfect())).toBe(10);
    expect(scoreOf(SCENARIOS, allWrong())).toBe(0);
    const mixed = { ...allWrong(), q1: 'q1b', q2: 'q2c', q3: 'q3a' };
    expect(scoreOf(SCENARIOS, mixed)).toBe(3);
  });
  it('shuffling does not change scoring', () => {
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const order = makeOptionOrder(SCENARIOS, rand);
    for (const s of SCENARIOS) {
      const shown = orderedOptions(s, order);
      expect(shown.map((o) => o.id).sort()).toEqual(s.options.map((o) => o.id).sort());
      const pickedByPosition = shown.find((o) => o.correct)!;
      expect(isCorrect(s, pickedByPosition.id)).toBe(true);
    }
  });
  it('shuffle is a permutation', () => {
    expect(shuffle([1, 2, 3, 4, 5]).sort()).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('ranks', () => {
  it('maps score bands', () => {
    expect(rankFor(10).title).toBe('Хоймрын эзэн');
    expect(rankFor(9).title).toBe('Хоймрын эзэн');
    expect(rankFor(8).title).toBe('Хүндэт зочин');
    expect(rankFor(7).title).toBe('Хүндэт зочин');
    expect(rankFor(6).title).toBe('Цайны зочин');
    expect(rankFor(4).title).toBe('Цайны зочин');
    expect(rankFor(3).title).toBe('Босгоны сурагч');
    expect(rankFor(0).title).toBe('Босгоны сурагч');
  });
});

describe('achievements', () => {
  it('perfect game unlocks all but learner', () => {
    expect(earnedAchievements(perfect(), null).sort()).toEqual(['bosgo', 'dom', 'tsai', 'tseergui']);
  });
  it('awards learner only when the score improves on a previous completed game', () => {
    const oneCorrect = { ...allWrong(), q1: 'q1b' };
    expect(earnedAchievements(allWrong(), 0)).toEqual([]);
    expect(earnedAchievements(oneCorrect, null)).toEqual([]);
    expect(earnedAchievements(oneCorrect, 1)).toEqual([]);
    expect(earnedAchievements(oneCorrect, 2)).toEqual([]);
    expect(earnedAchievements(oneCorrect, 0)).toEqual(['learner']);
    expect(earnedAchievements(perfect(), 9)).toContain('learner');
  });
  it('mixed: only the matching groups unlock', () => {
    const a = { ...allWrong(), q2: 'q2c', q3: 'q3a' };
    expect(earnedAchievements(a, null)).toEqual(['bosgo']);
    const b = { ...allWrong(), q5: 'q5c', q8: 'q8c' };
    expect(earnedAchievements(b, null)).toEqual(['dom']);
    const c = { ...allWrong(), q4: 'q4b', q6: 'q6b', q7: 'q7a' };
    expect(earnedAchievements(c, null)).toEqual(['tsai']);
  });
  it('nothing unlocks for an unfinished game', () => {
    expect(earnedAchievements({ q1: 'q1b' }, 0)).toEqual([]);
  });
});

describe('sharing', () => {
  it('builds the share text from the brief', () => {
    expect(shareText(8, 'Хүндэт зочин')).toBe(
      'Би «БОЛОХГҮЙ!» тоглоомонд 8/10 оноо авч, «Хүндэт зочин» цол хүртлээ. 😄 Чи Монгол айлд ганц ч цээр зөрчилгүй зочилж чадах уу?',
    );
    expect(shareText(8, 'X', 'https://a.b/')).toMatch(/ https:\/\/a\.b\/$/);
  });
  it('only uses real public URLs', () => {
    expect(publicUrl({ href: 'http://localhost:5173/', protocol: 'http:', hostname: 'localhost' })).toBeUndefined();
    expect(publicUrl({ href: 'file:///x', protocol: 'file:', hostname: '' })).toBeUndefined();
    expect(publicUrl({ href: 'http://172.16.0.1/', protocol: 'http:', hostname: '172.16.0.1' })).toBeUndefined();
    expect(publicUrl({ href: 'http://[::1]/', protocol: 'http:', hostname: '[::1]' })).toBeUndefined();
    expect(publicUrl({ href: 'https://example.com/g#x', protocol: 'https:', hostname: 'example.com' })).toBe('https://example.com/g');
  });
});
