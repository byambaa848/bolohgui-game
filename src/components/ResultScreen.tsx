import { useState } from 'react';
import { BookOpen, Check, Coffee, Crown, DoorOpen, Map, MessageCircle, RefreshCw, RotateCcw, Search, Star, Trophy, X } from 'lucide-react';
import farewell from '../art/images/farewell.webp';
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
      <section className="overflow-hidden rounded-[1.75rem] border border-[#d8c7a7] bg-[#fcf6ea] text-[#203129] shadow-[0_10px_26px_-12px_#4b362b55]" aria-label="Үр дүн">
        <div className="relative h-36 overflow-hidden bg-[#233a30] sm:h-44">
          <img src={farewell} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_42%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#15291ed9] via-transparent to-[#14261d12]" />
          <div className="absolute left-0 right-0 top-0 flex items-center gap-2 px-[1.125rem] pt-4 text-xs font-extrabold tracking-wide text-[#fff0d0] sm:px-6">
            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#f0c77c]" aria-hidden="true" />
            Айлчлалын дүн
          </div>
        </div>
        <div className="relative border-t-2 border-[#c19a61] px-[1.125rem] pb-4 pt-4 sm:px-6">
          <div className="flex items-start justify-between gap-2 sm:gap-4">
            <div className="min-w-0 pb-1">
              <p className="flex items-center gap-1.5 text-sm font-bold text-[#75502c]">
                <RankIcon size={16} className="shrink-0" aria-hidden="true" />
                <span className="min-w-0 [overflow-wrap:anywhere]">{display}</span>
              </p>
              <h1 className="mt-1.5 font-display text-[clamp(1.2rem,5.3vw,1.875rem)] font-black leading-tight">{rank.title}</h1>
              <p className="mt-2 text-sm leading-relaxed text-[#4d5a49]">{rank.message}</p>
            </div>
            <div className="-mt-[2.625rem] grid h-[5.75rem] w-[5.75rem] shrink-0 place-items-center rounded-full bg-[#21382e] p-1.5 text-center text-[#f8e5bb] ring-4 ring-[#fcf6ea] sm:-mt-14 sm:h-[7.25rem] sm:w-[7.25rem] sm:p-2">
              <div className="grid h-full w-full place-items-center rounded-full p-[3px]" style={{ background: `conic-gradient(#f0c77c ${score * 10}%, #557061 0)` }}>
                <div className="grid h-full w-full content-center rounded-full bg-[#21382e]">
                  <p className="font-display text-[1.75rem] font-black leading-none tabular-nums sm:text-[2.35rem]">{score}<span className="text-[0.75rem] font-bold text-[#e5cf9f] sm:text-sm">/10</span></p>
                  <p className="mt-1 text-[10px] font-bold">Ёсны оноо</p>
                </div>
              </div>
            </div>
          </div>
          <dl className="mt-4 grid grid-cols-3 divide-x divide-[#ded1b9] rounded-2xl border border-[#e6d9c1] bg-[#f4ebd9] py-3 text-center">
            <div className="px-1">
              <dt className="grid justify-items-center gap-1 whitespace-nowrap text-[11px] font-bold text-[#476752]"><Check size={13} aria-hidden="true" /> Зөв</dt>
              <dd className="mt-0.5 font-display text-lg font-black tabular-nums">{score}</dd>
            </div>
            <div className="px-1">
              <dt className="grid justify-items-center gap-1 whitespace-nowrap text-[11px] font-bold text-[#903f30]"><X size={13} aria-hidden="true" /> Алдсан</dt>
              <dd className="mt-0.5 font-display text-lg font-black tabular-nums">{wrong}</dd>
            </div>
            <div className="px-1">
              <dt className="grid justify-items-center gap-1 whitespace-nowrap text-[11px] font-bold text-[#75502c]"><Trophy size={13} aria-hidden="true" /> Өөрийн дээд</dt>
              <dd className="mt-0.5 font-display text-lg font-black tabular-nums">{best ?? score}<span className="text-xs font-bold">/10</span></dd>
            </div>
          </dl>
        </div>
      </section>

      <h2 className="mt-6 font-display text-lg font-extrabold">Амжилтууд</h2>
      <div className="mt-2"><AchievementGallery unlocked={unlocked} fresh={fresh} /></div>

      <section className="mt-6 rounded-3xl border border-[#dfd1b8] bg-[#fbf5e7] p-3 sm:p-4" aria-labelledby="share-card-heading">
        <h2 id="share-card-heading" className="mb-3 px-1 font-display text-lg font-extrabold text-[#203129]">Үр дүнгийн карт</h2>
        <ShareCardGenerator data={{ name: display, score, rank: rank.title, rankMessage: rank.message }} />
      </section>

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
