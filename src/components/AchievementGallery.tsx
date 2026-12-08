import { Award, Lock } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/meta';
import type { AchievementId } from '../data/types';

interface Props {
  unlocked: AchievementId[];
  /** Achievements unlocked for the first time in the run that just finished. */
  fresh?: AchievementId[];
}

export function AchievementGallery({ unlocked, fresh = [] }: Props) {
  return (
    <ul className="grid gap-2.5" aria-label="Амжилтууд">
      {ACHIEVEMENTS.map((a) => {
        const on = unlocked.includes(a.id);
        const isNew = fresh.includes(a.id);
        return (
          <li
            key={a.id}
            className={`flex items-center gap-3 rounded-2xl border-2 p-3 ${on ? 'border-ochre bg-[#FFF6DF]' : 'border-navy/10 bg-white/60 opacity-80'} ${isNew ? 'anim-pop' : ''}`}
          >
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${on ? 'bg-ochre text-navy' : 'bg-navy/10 text-navy/50'}`}>
              {on ? <Award size={22} aria-hidden="true" /> : <Lock size={18} aria-hidden="true" />}
            </span>
            <div className="min-w-0 text-sm">
              <p className="font-extrabold">
                {on ? a.name : 'Нууц амжилт'}
                {isNew && <span className="ml-2 rounded-full bg-terracotta px-2 py-0.5 text-[10px] font-bold text-felt">Шинэ</span>}
              </p>
              {on && <p className="text-navy/70">{a.how}</p>}
              <span className="sr-only">{on ? 'Нээгдсэн' : 'Түгжээтэй'}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
