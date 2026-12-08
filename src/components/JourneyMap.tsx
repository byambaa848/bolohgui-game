import type { Scenario } from '../data/types';
import { isCorrect, type Answers } from '../lib/game';

interface Props {
  scenarios: Scenario[];
  index: number;
  answers: Answers;
}

/** Journey progress: one waypoint per scenario along a dashed trail. */
export function JourneyMap({ scenarios, index, answers }: Props) {
  const cur = scenarios[index];
  return (
    <nav aria-label="Аяллын явц" className="w-full">
      <div className="flex items-center justify-between text-xs font-semibold text-navy/70">
        <span>{cur.stage}</span>
        <span>
          {index + 1} / {scenarios.length}
        </span>
      </div>
      <ol className="mt-2 flex items-center gap-1" role="list">
        {scenarios.map((s, i) => {
          const a = answers[s.id];
          const done = a !== undefined;
          const ok = done && isCorrect(s, a);
          const here = i === index;
          const bg = done ? (ok ? 'bg-good' : 'bg-bad') : here ? 'bg-ochre' : 'bg-navy/15';
          return (
            <li key={s.id} className="flex flex-1 items-center" aria-current={here ? 'step' : undefined}>
              <span
                className={`block h-3 w-3 shrink-0 rounded-full ${bg} ${here ? 'ring-2 ring-terracotta ring-offset-2 ring-offset-felt' : ''}`}
                aria-label={`${i + 1}-р алхам${done ? (ok ? ', зөв' : ', алдсан') : here ? ', одоо' : ''}`}
              />
              {i < scenarios.length - 1 && <span className="mx-0.5 h-px flex-1 border-t-2 border-dashed border-navy/25" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
