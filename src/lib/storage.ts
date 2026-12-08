import type { AchievementId } from '../data/types';

const KEY = 'bolohgui.v1';

export interface Saved {
  best: number | null;
  lastScore: number | null;
  bonusBest: number | null;
  achievements: AchievementId[];
  name: string;
}

const EMPTY: Saved = { best: null, lastScore: null, bonusBest: null, achievements: [], name: '' };

export function loadSaved(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...EMPTY };
    const p = JSON.parse(raw) as Partial<Saved>;
    return {
      best: typeof p.best === 'number' ? p.best : null,
      lastScore: typeof p.lastScore === 'number' ? p.lastScore : null,
      bonusBest: typeof p.bonusBest === 'number' ? p.bonusBest : null,
      achievements: Array.isArray(p.achievements) ? p.achievements : [],
      name: typeof p.name === 'string' ? p.name.slice(0, 24) : '',
    };
  } catch {
    return { ...EMPTY };
  }
}

export function persist(s: Saved): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
    return true;
  } catch {
    return false; // storage blocked: game still works, progress just isn't kept
  }
}

export function mergeAchievements(a: AchievementId[], b: AchievementId[]): AchievementId[] {
  return Array.from(new Set([...a, ...b]));
}
