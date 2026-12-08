import { useState } from 'react';
import { BookOpen, Coffee, Crown, DoorOpen, Map, MessageCircle, RefreshCw, RotateCcw, Search, Star } from 'lucide-react';
import { SCENARIOS } from '../data/scenarios';
import { BOOK_REF, type AchievementId } from '../data/types';
import { isCorrect, rankFor, scoreOf, type Answers } from '../lib/game';
import { AchievementGallery } from './AchievementGallery';
import { ShareCardGenerator } from './ShareCardGenerator';

interface Props {
  name: string;
  answers: Answers;
  best: number | null;
  unlocked: AchievementId[];
  fresh: AchievementId[];
  onRestart: () => void;
  onBonus: () => void;
  onReflection: () => void;
  onLibrary: () => void;
  onChapters: () => void;
}

export function ResultScreen({ name, answers, best, unlocked, fresh, onRestart, onBonus, onReflection, onLibrary, onChapters }: Props) {
  const [showMistakes, setShowMistakes] = useState(false);
  const score = scoreOf(SCENARIOS, answers);
  const wrong = SCENARIOS.length - score;
  const rank = rankFor(score);
  const RankIcon = score >= 9 ? Crown : score >= 7 ? Star : score >= 4 ? Coffee : DoorOpen;
  const display = name.trim() || 'Зочин';
  const mistakes = SCENARIOS.filter((s) => answers[s.id] && !isCorrect(s, answers[s.id]));

  return (
    <div className="anim-rise">
      <section className="overflow-hidden rounded-3xl bg-navy p-5 text-center text-felt shadow-lg" aria-label="Үр дүн">
        <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl border border-ochre/50 bg-ochre/10 text-ochre">
          <RankIcon size={25} aria-hidden="true" />
        </div>
        <p className="break-words text-sm font-semibold opacity-80">{display}</p>
        <p className="mt-1 font-display text-7xl font-black text-ochre">{score}<span className="text-3xl text-felt/60">/10</span></p>
        <p className="text-xs font-semibold uppercase tracking-widest opacity-70">Ёсны оноо</p>
        <h1 className="mt-3 font-display text-3xl font-black">{rank.title}</h1>
        <p className="mt-3 text-[15px] leading-snug">{rank.message}</p>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
          <div className="rounded-xl bg-white/10 p-2"><dt className="text-[11px] opacity-70">Зөв</dt><dd className="text-xl font-extrabold">{score}</dd></div>
          <div className="rounded-xl bg-white/10 p-2"><dt className="text-[11px] opacity-70">Алдсан</dt><dd className="text-xl font-extrabold">{wrong}</dd></div>
          <div className="rounded-xl bg-white/10 p-2"><dt className="text-[11px] opacity-70">Өөрийн дээд</dt><dd className="text-xl font-extrabold">{best ?? score}/10</dd></div>
        </dl>
      </section>

      <h2 className="mt-6 font-display text-lg font-extrabold">Амжилтууд</h2>
      <div className="mt-2"><AchievementGallery unlocked={unlocked} fresh={fresh} /></div>

      <h2 className="mt-6 font-display text-lg font-extrabold">Үр дүнгийн карт</h2>
      <div className="mt-2">
        <ShareCardGenerator data={{ name: display, score, rank: rank.title, rankMessage: rank.message }} />
      </div>

      <div className="mt-4 grid gap-2.5">
        <button type="button" onClick={() => setShowMistakes((visible) => !visible)} aria-expanded={showMistakes} className={btn}>
          <Search size={18} aria-hidden="true" /> Алдсан цээрүүдээ харах
        </button>
        {showMistakes && (
          <div className="anim-rise rounded-2xl border border-navy/10 bg-white p-3">
            {mistakes.length === 0 ? (
              <p className="text-[15px] font-semibold">Та нэг ч цээр зөрчөөгүй байна. Яасан сайн зочин вэ!</p>
            ) : (
              <ul className="grid gap-3">
                {mistakes.map((s) => {
                  const mine = s.options.find((o) => o.id === answers[s.id])!;
                  return (
                    <li key={s.id} className="rounded-xl bg-bad/5 p-3 text-[14px] leading-relaxed">
                      <p className="font-extrabold">{s.title}</p>
                      <p className="text-navy/75">{s.question}</p>
                      <p className="mt-1"><span className="font-bold text-bad">Таны хариулт:</span> {mine.text}</p>
                      <p><span className="font-bold text-good">Уламжлалт зөв үйлдэл:</span> {s.correctAction}</p>
                      <p className="mt-1 text-[13px]">{s.explanation}</p>
                      {s.modernNote && <p className="mt-1 text-[13px] text-navy/75">{s.modernNote}</p>}
                      <p className="mt-1 text-[12px] text-navy/65">{BOOK_REF} PDF х. {s.page}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
        <button type="button" onClick={onRestart} className={btn}><RotateCcw size={18} aria-hidden="true" /> Дахин тоглох</button>
        <button type="button" onClick={onChapters} className={btn}><Map size={18} aria-hidden="true" /> Аяллын бүлгүүд</button>
        <button type="button" onClick={onBonus} className={btn}><RefreshCw size={18} aria-hidden="true" /> Дахин нэг айлд зочлох</button>
        <button type="button" onClick={onLibrary} className={btn}><BookOpen size={18} aria-hidden="true" /> Цээрийн учир</button>
        <button type="button" onClick={onReflection} className={btn}><MessageCircle size={18} aria-hidden="true" /> Нэг бодол (заавал биш)</button>
      </div>
    </div>
  );
}

const btn =
  'flex min-h-[50px] items-center justify-center gap-2 rounded-xl border-2 border-navy/20 bg-white px-3 py-3 text-[15px] font-bold transition hover:border-ochre active:scale-[0.99]';
