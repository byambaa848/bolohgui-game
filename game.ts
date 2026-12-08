import type { AchievementId, Option, Scenario } from '../data/types';
import { SCENARIOS } from '../data/scenarios';
import { CORRECT_REACTIONS, WRONG_REACTIONS } from '../data/meta';

// ---------- Randomisation (once per playthrough) ----------

/** Fisher–Yates. `rand` is injectable so tests can be deterministic. */
export function shuffle<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Returns, per scenario id, the option ids in the order they will be shown. */
export function makeOptionOrder(
  scenarios: readonly Scenario[],
  rand: () => number = Math.random,
): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const s of scenarios) out[s.id] = shuffle(s.options.map((o) => o.id), rand);
  return out;
}

export function orderedOptions(s: Scenario, order: Record<string, string[]>): Option[] {
  const ids = order[s.id] ?? s.options.map((o) => o.id);
  return ids.map((id) => s.options.find((o) => o.id === id)!).filter(Boolean);
}

// ---------- Scoring (derived from answers, so it can never double-count) ----------

export type Answers = Record<string, string>; // scenarioId -> chosen option id

export function isCorrect(s: Scenario, optionId: string): boolean {
  return s.options.some((o) => o.id === optionId && o.correct);
}

export function scoreOf(scenarios: readonly Scenario[], answers: Answers): number {
  let n = 0;
  for (const s of scenarios) {
    const a = answers[s.id];
    if (a && isCorrect(s, a)) n++;
  }
  return n;
}

export function answeredCount(scenarios: readonly Scenario[], answers: Answers): number {
  return scenarios.filter((s) => answers[s.id] !== undefined).length;
}

// ---------- Ranks ----------

export interface Rank {
  title: string;
  message: string;
}

export function rankFor(score: number): Rank {
  if (score >= 9)
    return { title: 'Хоймрын эзэн', message: 'Эмээ танд дахин цай аягаллаа! Та энэ удаагийн сорилтыг гайхалтай давлаа.' };
  if (score >= 7) return { title: 'Хүндэт зочин', message: 'Айлынхан таныг дахин ирээрэй гэлээ.' };
  if (score >= 4) return { title: 'Цайны зочин', message: 'Цайгаа уулаа, ёсноос бас суралцлаа.' };
  return {
    title: 'Босгоны сурагч',
    message: 'Анхны айлчлал тань шинэ мэдлэгээр дүүрэн байлаа. Дахин нэг зочлоод үзээрэй.',
  };
}

// ---------- Achievements ----------

const correctIds = (ids: string[], answers: Answers) =>
  ids.every((id) => {
    const s = SCENARIOS.find((x) => x.id === id);
    return !!s && answers[id] !== undefined && isCorrect(s, answers[id]);
  });

/**
 * Achievements earned by a *finished* core game.
 * `reviewedMistakes` is true only if the player actually opened the mistakes review.
 */
export function earnedAchievements(answers: Answers, reviewedMistakes: boolean): AchievementId[] {
  if (answeredCount(SCENARIOS, answers) < SCENARIOS.length) return [];
  const out: AchievementId[] = [];
  const score = scoreOf(SCENARIOS, answers);
  if (score === SCENARIOS.length) out.push('tseergui');
  if (correctIds(['q1', 'q2', 'q3'], answers)) out.push('bosgo');
  if (correctIds(['q4', 'q6', 'q7'], answers)) out.push('tsai');
  if (correctIds(['q5', 'q8', 'q9'], answers)) out.push('dom');
  if (score < SCENARIOS.length && reviewedMistakes) out.push('learner');
  return out;
}

// ---------- Feedback wording ----------

export function reactionFor(index: number, correct: boolean): string {
  const pool = correct ? CORRECT_REACTIONS : WRONG_REACTIONS;
  return pool[index % pool.length];
}

// ---------- Share ----------

export function shareText(score: number, rank: string, url?: string): string {
  const base = `Би «БОЛОХГҮЙ!» тоглоомонд ${score}/10 оноо авч, «${rank}» цол хүртлээ. 😄 Чи Монгол айлд ганц ч цээр зөрчилгүй зочилж чадах уу?`;
  return url ? `${base} ${url}` : base;
}

/** Returns the page URL only when it looks like a real public deployment. */
export function publicUrl(loc: Pick<Location, 'href' | 'protocol' | 'hostname'>): string | undefined {
  if (loc.protocol !== 'https:' && loc.protocol !== 'http:') return undefined;
  const h = loc.hostname;
  if (!h || h === 'localhost' || h.endsWith('.local') || /^(127\.|10\.|192\.168\.|0\.0\.0\.0)/.test(h)) return undefined;
  return loc.href.split('#')[0];
}
