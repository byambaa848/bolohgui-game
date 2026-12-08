import { SceneArt } from '../art/Scenes';
import { CharacterDialogue } from './CharacterDialogue';
import { FeedbackPanel } from './FeedbackPanel';
import { GerFloorPlan } from './GerFloorPlan';
import { ExteriorPicker, VisualChoice, stateClasses, stateOf } from './VisualChoice';
import { reactionFor } from '../lib/game';
import type { Option, Scenario } from '../data/types';

interface Props {
  scenario: Scenario;
  /** Options in the order chosen for this playthrough. */
  options: Option[];
  index: number;
  total: number;
  answer?: string;
  onAnswer: (optionId: string) => void;
  onNext: () => void;
  nextLabel?: string;
}

const LETTERS = ['А', 'Б', 'В'];

export function ScenarioCard({ scenario: s, options, index, answer, onAnswer, onNext, nextLabel }: Props) {
  const picked = options.find((o) => o.id === answer);
  const correct = !!picked?.correct;
  // visual pickers carry their own text; exterior + floor plan also get a text list for accessibility
  const showTextList = s.interaction === 'text' || s.interaction === 'dialogue' || s.interaction === 'exterior' || s.interaction === 'floorplan';
  const dialogueStyle = s.interaction === 'dialogue';

  return (
    <article className="anim-rise" aria-labelledby={`title-${s.id}`}>
      <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm">
        {s.interaction === 'exterior' ? (
          <ExteriorPicker options={options} answer={answer} onPick={onAnswer} />
        ) : (
          <SceneArt scene={s.scene} />
        )}
      </div>

      <h2 id={`title-${s.id}`} className="mt-4 font-display text-xl font-extrabold text-navy">
        <span className="mr-2 text-terracotta">{index + 1}.</span>
        {s.title}
      </h2>
      <p className="mt-1 text-[15px] leading-relaxed text-navy/85">{s.narrative}</p>

      {s.dialogue?.map((d, i) => (
        <CharacterDialogue key={i} who={d.who} line={d.line} className="mt-3" />
      ))}

      <p className="mt-4 rounded-xl bg-navy px-4 py-3 text-[16px] font-bold leading-snug text-felt">{s.question}</p>

      {s.interaction === 'floorplan' && (
        <div className="mt-3">
          <GerFloorPlan options={options} answer={answer} onPick={onAnswer} />
          <p className="mt-1 text-center text-[11px] text-navy/60">Гэрийн дээрээс харсан хураангуй зураг (хэмжээгүй).</p>
        </div>
      )}

      {(s.interaction === 'cards' || s.interaction === 'knives' || s.interaction === 'farewell') && (
        <div className="mt-3">
          <VisualChoice options={options} answer={answer} onPick={onAnswer} />
        </div>
      )}

      {showTextList && (
        <div className="mt-3" role="group" aria-label={s.interaction === 'exterior' || s.interaction === 'floorplan' ? 'Текстээр сонгох' : 'Хариултууд'}>
          {(s.interaction === 'exterior' || s.interaction === 'floorplan') && (
            <p className="mb-1.5 text-xs font-semibold text-navy/60">Эсвэл текстээр сонгоно уу:</p>
          )}
          <div className="grid gap-2.5">
            {options.map((o, i) => {
              const st = stateOf(o, answer);
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => onAnswer(o.id)}
                  aria-disabled={!!answer}
                  className={`flex min-h-[52px] items-center gap-3 rounded-2xl border-2 px-3.5 py-3 text-left text-[15px] font-semibold leading-snug transition ${stateClasses[st]} ${dialogueStyle ? 'rounded-bl-sm' : ''} ${answer ? 'cursor-default' : 'active:scale-[0.99]'}`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy/10 text-xs font-extrabold" aria-hidden="true">
                    {LETTERS[i]}
                  </span>
                  <span>{o.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {answer && picked && (
        <FeedbackPanel
          scenario={s}
          correct={correct}
          reaction={reactionFor(index, correct)}
          onNext={onNext}
          nextLabel={nextLabel ?? 'Цааш аялъя'}
        />
      )}
    </article>
  );
}
