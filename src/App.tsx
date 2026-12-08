import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Home, RotateCcw } from 'lucide-react';
import { BONUS } from './data/bonus';
import { SCENARIOS } from './data/scenarios';
import type { AchievementId, Scenario } from './data/types';
import { earnedAchievements, makeOptionOrder, orderedOptions, scoreOf, type Answers } from './lib/game';
import { loadSaved, mergeAchievements, persist, type Saved } from './lib/storage';
import { AchievementGallery } from './components/AchievementGallery';
import { ChaptersScreen } from './components/ChaptersScreen';
import { CulturalLibrary } from './components/CulturalLibrary';
import { JourneyMap } from './components/JourneyMap';
import { ReflectionScreen } from './components/ReflectionScreen';
import { ResultScreen } from './components/ResultScreen';
import { ScenarioCard } from './components/ScenarioCard';
import { ScoreTracker } from './components/ScoreTracker';
import { WelcomeScreen } from './components/WelcomeScreen';

type Screen = 'welcome' | 'chapters' | 'play' | 'result' | 'reflection' | 'library' | 'achievements' | 'bonus' | 'bonus-result';

interface Run {
  order: Record<string, string[]>;
  answers: Answers;
  index: number;
}

const freshRun = (list: Scenario[]): Run => ({ order: makeOptionOrder(list), answers: {}, index: 0 });

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [saved, setSaved] = useState<Saved>(() => loadSaved());
  const [run, setRun] = useState<Run>(() => freshRun(SCENARIOS));
  const [bonus, setBonus] = useState<Run>(() => freshRun(BONUS));
  const [fresh, setFresh] = useState<AchievementId[]>([]);
  const [chaptersBack, setChaptersBack] = useState<'welcome' | 'result'>('welcome');
  const [confirmRestart, setConfirmRestart] = useState(false);

  const update = useCallback((patch: Partial<Saved>) => {
    setSaved((s) => {
      const next = { ...s, ...patch };
      persist(next);
      return next;
    });
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [screen, run.index, bonus.index]);

  // ---- core game ----
  const startGame = () => {
    setRun(freshRun(SCENARIOS));
    setFresh([]);
    setConfirmRestart(false);
    setScreen('play');
  };

  const answer = (list: Scenario[], set: React.Dispatch<React.SetStateAction<Run>>) => (optionId: string) =>
    set((r) => {
      const s = list[r.index];
      if (r.answers[s.id] !== undefined) return r; // locked: ignore repeat clicks
      if (!s.options.some((o) => o.id === optionId)) return r;
      return { ...r, answers: { ...r.answers, [s.id]: optionId } };
    });

  const finishGame = () => {
    const score = scoreOf(SCENARIOS, run.answers);
    const earned = earnedAchievements(run.answers, saved.lastScore);
    setFresh(earned.filter((id) => !saved.achievements.includes(id)));
    update({
      best: saved.best === null ? score : Math.max(saved.best, score),
      lastScore: score,
      achievements: mergeAchievements(saved.achievements, earned),
    });
    setScreen('result');
  };

  const next = () => {
    if (!run.answers[SCENARIOS[run.index].id]) return;
    if (run.index >= SCENARIOS.length - 1) finishGame();
    else setRun((r) => r.index === run.index ? { ...r, index: r.index + 1 } : r);
  };

  const openChapters = (from: 'welcome' | 'result') => {
    setChaptersBack(from);
    setScreen('chapters');
  };

  // ---- bonus mode ----
  const startBonus = () => {
    setBonus(freshRun(BONUS));
    setScreen('bonus');
  };
  const nextBonus = () => {
    if (!bonus.answers[BONUS[bonus.index].id]) return;
    if (bonus.index >= BONUS.length - 1) {
      const sc = scoreOf(BONUS, bonus.answers);
      update({ bonusBest: saved.bonusBest === null ? sc : Math.max(saved.bonusBest, sc) });
      setScreen('bonus-result');
    } else setBonus((r) => r.index === bonus.index ? { ...r, index: r.index + 1 } : r);
  };

  const score = useMemo(() => scoreOf(SCENARIOS, run.answers), [run.answers]);
  const bonusScore = useMemo(() => scoreOf(BONUS, bonus.answers), [bonus.answers]);
  const home = () => {
    setConfirmRestart(false);
    setScreen('welcome');
  };

  const playing = screen === 'play';
  const inBonus = screen === 'bonus';

  return (
    <div className="felt-bg min-h-screen">
      <header className="sticky top-0 z-20 border-b border-navy/10 bg-felt/95 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-2 px-4 py-2.5">
          {screen === 'welcome' ? (
            <span className="font-display text-sm font-black tracking-wide text-terracotta">БОЛОХГҮЙ!</span>
          ) : (
            <button type="button" onClick={home} className="flex min-h-[40px] items-center gap-1 rounded-lg px-2 text-sm font-bold text-navy" aria-label="Нүүр хуудас руу буцах">
              <Home size={16} aria-hidden="true" /> Нүүр
            </button>
          )}
          <div className="flex items-center gap-2">
            {playing && <ScoreTracker score={score} total={SCENARIOS.length} />}
            {inBonus && <ScoreTracker score={bonusScore} total={BONUS.length} label="Нэмэлт оноо" />}
            {(playing || inBonus) && (
              confirmRestart ? (
                <span className="flex items-center gap-1 text-xs font-bold">
                  Дахин эхлэх үү?
                  <button type="button" className="min-h-[36px] rounded-lg bg-terracotta px-2.5 text-felt" onClick={() => (playing ? startGame() : (startBonus(), setConfirmRestart(false)))}>Тийм</button>
                  <button type="button" className="min-h-[36px] rounded-lg bg-navy/10 px-2.5" onClick={() => setConfirmRestart(false)}>Үгүй</button>
                </span>
              ) : (
                <button type="button" onClick={() => setConfirmRestart(true)} className="flex min-h-[40px] items-center gap-1 rounded-lg px-2 text-sm font-bold text-navy" aria-label="Дахин эхлэх">
                  <RotateCcw size={16} aria-hidden="true" />
                </button>
              )
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-xl px-4 pb-16 pt-4">
        {screen === 'welcome' && (
          <WelcomeScreen
            name={saved.name}
            onName={(v) => update({ name: v.slice(0, 24) })}
            best={saved.best}
            bonusBest={saved.bonusBest}
            onStart={startGame}
            onBonus={startBonus}
            onLibrary={() => setScreen('library')}
            onAchievements={() => setScreen('achievements')}
            onChapters={() => openChapters('welcome')}
          />
        )}

        {screen === 'chapters' && (
          <>
            <BackBtn onClick={() => setScreen(chaptersBack)} />
            <ChaptersScreen best={saved.best} onStart={startGame} />
          </>
        )}

        {playing && (
          <div>
            <JourneyMap scenarios={SCENARIOS} index={run.index} answers={run.answers} />
            <div className="mt-4">
              <ScenarioCard
                key={SCENARIOS[run.index].id}
                scenario={SCENARIOS[run.index]}
                options={orderedOptions(SCENARIOS[run.index], run.order)}
                index={run.index}
                total={SCENARIOS.length}
                answer={run.answers[SCENARIOS[run.index].id]}
                onAnswer={answer(SCENARIOS, setRun)}
                onNext={next}
              />
            </div>
          </div>
        )}

        {screen === 'result' && (
          <ResultScreen
            name={saved.name}
            answers={run.answers}
            best={saved.best}
            unlocked={saved.achievements}
            fresh={fresh}
            onRestart={startGame}
            onBonus={startBonus}
            onReflection={() => setScreen('reflection')}
            onLibrary={() => setScreen('library')}
            onChapters={() => openChapters('result')}
          />
        )}

        {screen === 'reflection' && <ReflectionScreen onBack={() => setScreen('result')} />}

        {screen === 'library' && (
          <div>
            <BackBtn onClick={() => setScreen(Object.keys(run.answers).length === SCENARIOS.length ? 'result' : 'welcome')} />
            <CulturalLibrary />
          </div>
        )}

        {screen === 'achievements' && (
          <div>
            <h2 className="font-display text-2xl font-extrabold">Амжилтууд</h2>
            <p className="mb-3 mt-1 text-sm text-navy/70">Нээсэн амжилтууд энэ төхөөрөмж дээр хадгалагдана.</p>
            <AchievementGallery unlocked={saved.achievements} />
          </div>
        )}

        {inBonus && (
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-terracotta">Дахин нэг айлд зочлох · нэмэлт горим</p>
            <JourneyMap scenarios={BONUS} index={bonus.index} answers={bonus.answers} />
            <div className="mt-4">
              <ScenarioCard
                key={BONUS[bonus.index].id}
                scenario={BONUS[bonus.index]}
                options={orderedOptions(BONUS[bonus.index], bonus.order)}
                index={bonus.index}
                total={BONUS.length}
                answer={bonus.answers[BONUS[bonus.index].id]}
                onAnswer={answer(BONUS, setBonus)}
                onNext={nextBonus}
              />
            </div>
          </div>
        )}

        {screen === 'bonus-result' && (
          <div className="anim-rise text-center">
            <h2 className="font-display text-2xl font-extrabold">Нэмэлт аялал дууслаа</h2>
            <p className="mt-3 font-display text-6xl font-black text-terracotta">{bonusScore}<span className="text-2xl text-navy/50">/{BONUS.length}</span></p>
            <p className="mt-2 text-sm text-navy/70">Нэмэлт горимын дээд оноо {saved.bonusBest ?? bonusScore}/{BONUS.length}</p>
            <div className="mt-5 grid gap-2.5">
              <button type="button" onClick={startBonus} className="min-h-[50px] rounded-xl bg-terracotta px-3 py-3 font-extrabold text-felt">Дахин оролдох</button>
              <button type="button" onClick={() => setScreen('library')} className="min-h-[50px] rounded-xl border-2 border-navy/20 bg-white px-3 py-3 font-bold">Цээрийн учир</button>
              <button type="button" onClick={home} className="min-h-[50px] rounded-xl border-2 border-navy/20 bg-white px-3 py-3 font-bold">Нүүр хуудас</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function BackBtn({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="mb-3 flex min-h-[40px] items-center gap-1 rounded-lg text-sm font-bold">
      <ArrowLeft size={16} aria-hidden="true" /> Буцах
    </button>
  );
}
