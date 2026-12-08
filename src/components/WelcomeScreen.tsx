import { Award, BookOpen, Map, Play, RefreshCw } from 'lucide-react';
import { SceneArt } from '../art/Scenes';
import { BONUS } from '../data/bonus';
import { INTRO_LINE } from '../data/meta';
import { CharacterDialogue } from './CharacterDialogue';

interface Props {
  name: string;
  onName: (v: string) => void;
  best: number | null;
  bonusBest: number | null;
  onStart: () => void;
  onBonus: () => void;
  onLibrary: () => void;
  onAchievements: () => void;
  onChapters: () => void;
}

export function WelcomeScreen({ name, onName, best, bonusBest, onStart, onBonus, onLibrary, onAchievements, onChapters }: Props) {
  return (
    <div className="anim-rise">
      <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow">
        <SceneArt scene="countryside" />
      </div>

      <h1 className="mt-5 text-center font-display text-5xl font-black tracking-tight text-terracotta">БОЛОХГҮЙ!</h1>
      <p className="mt-1 text-center text-base font-bold text-navy">Монгол айлд зочлох 10 сорилт</p>
      <p className="mt-3 text-center text-[15px] leading-snug text-navy/85">Та Монгол айлд ганц ч цээр зөрчилгүй зочилж чадах уу?</p>

      <CharacterDialogue who="grandpa" line={INTRO_LINE} className="mt-5" />

      <label className="mt-5 block text-sm font-bold" htmlFor="player-name">Таны нэр (заавал биш)</label>
      <input
        id="player-name"
        value={name}
        onChange={(e) => onName(e.target.value)}
        maxLength={24}
        placeholder="Зочин"
        autoComplete="off"
        className="mt-1 min-h-[48px] w-full rounded-xl border-2 border-navy/20 bg-white px-3 text-base outline-none focus:border-ochre"
      />

      <button type="button" onClick={onStart} className="mt-4 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-terracotta px-4 py-3 text-lg font-extrabold text-felt shadow-md transition hover:brightness-110 active:scale-[0.99]">
        <Play size={20} aria-hidden="true" /> Аялалд гарцгаая
      </button>

      <div className="mt-3 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
        <button type="button" onClick={onChapters} className={sec}><Map size={16} aria-hidden="true" /> Аяллын бүлгүүд</button>
        <button type="button" onClick={onBonus} className={sec}><RefreshCw size={16} aria-hidden="true" /> Дахин нэг айлд зочлох</button>
        <button type="button" onClick={onLibrary} className={sec}><BookOpen size={16} aria-hidden="true" /> Цээрийн учир</button>
        <button type="button" onClick={onAchievements} className={sec}><Award size={16} aria-hidden="true" /> Амжилтууд</button>
      </div>

      {(best !== null || bonusBest !== null) && (
        <p className="mt-4 text-center text-sm text-navy/70">
          {best !== null && <>Хамгийн өндөр оноо: <strong>{best}/10</strong></>}
          {best !== null && bonusBest !== null && ' · '}
          {bonusBest !== null && <>Нэмэлт горим: <strong>{bonusBest}/{BONUS.length}</strong></>}
        </p>
      )}

      <p className="mt-6 text-center text-[11.5px] leading-relaxed text-navy/55">
        Зочилж буй байдал, яриа нь зохиомол. Цээрийн тайлбарууд нь Х. Нямбуу, Ц. Нацагдорж нарын «Монголчуудын цээрлэх ёсны хураангуй толь» (2008) номд тулгуурласан.
      </p>
    </div>
  );
}

const sec =
  'flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border-2 border-navy/20 bg-white px-2 py-2 text-[13px] font-bold transition hover:border-ochre active:scale-[0.99]';
