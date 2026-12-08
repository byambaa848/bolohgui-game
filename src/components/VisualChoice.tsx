import { Check, MapPin, X } from 'lucide-react';
import { ArtIcon } from '../art/Icons';
import exterior from '../art/images/exterior.webp';
import type { Option } from '../data/types';

export type ChoiceState = 'idle' | 'correct' | 'wrong' | 'reveal';

export function stateOf(o: Option, answer?: string): ChoiceState {
  if (!answer) return 'idle';
  if (o.id === answer) return o.correct ? 'correct' : 'wrong';
  if (o.correct) return 'reveal';
  return 'idle';
}

export const stateClasses: Record<ChoiceState, string> = {
  idle: 'border-navy/15 bg-white hover:border-ochre hover:bg-[#FFF8E6]',
  correct: 'border-good bg-good/10',
  wrong: 'border-bad bg-bad/10',
  reveal: 'border-good/60 border-dashed bg-good/5',
};

interface Props {
  options: Option[];
  answer?: string;
  onPick: (id: string) => void;
}

/** Illustrated answer cards (door steps, knife positions, exit order). Text is part of every card. */
export function VisualChoice({ options, answer, onPick }: Props) {
  return (
    <div role="group" aria-label="Зурагтай хариултууд" className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
      {options.map((o) => {
        const st = stateOf(o, answer);
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => onPick(o.id)}
            aria-disabled={!!answer}
            className={`flex min-h-[44px] flex-row items-center gap-3 rounded-2xl border-2 p-2.5 text-left transition min-[420px]:flex-col min-[420px]:items-stretch ${stateClasses[st]} ${answer ? 'cursor-default' : 'active:scale-[0.98]'}`}
          >
            {o.art && (
              <span className="block w-32 shrink-0 min-[420px]:w-full">
                <ArtIcon kind={o.art} label={o.text} decorative />
              </span>
            )}
            <span className="text-[14px] font-semibold leading-snug">{o.text}</span>
          </button>
        );
      })}
    </div>
  );
}

interface ExtProps {
  answer?: string;
  options: Option[];
  onPick: (id: string) => void;
}

const ZONES = [
  // From the south-facing door, the ger's western (баруун) side is on the viewer's left.
  { id: 'q1b', label: 'Гэрийн баруун тал', position: 'bottom-[18%] left-[3%]' },
  { id: 'q1c', label: 'Үүдний эгц өмнө', position: 'bottom-[4%] left-[35.5%]' },
  { id: 'q1a', label: 'Гэрийн зүүн тал', position: 'bottom-[18%] right-[3%]' },
];

const zoneColors: Record<ChoiceState, string> = {
  idle: 'border-felt/90 bg-navy/85 text-felt hover:border-ochre hover:bg-navy',
  correct: 'border-[#BEE8C9] bg-good text-white',
  wrong: 'border-[#FFD8D4] bg-bad text-white',
  reveal: 'border-[#BEE8C9] bg-good text-white',
};

/** Q1: pick where to dismount, directly on the illustrated exterior. */
export function ExteriorPicker({ answer, options, onPick }: ExtProps) {
  return (
    <div role="group" aria-label="Гэрийн гадна буух газраа сонгоно уу" className="relative">
      <img src={exterior} alt="Урд талаас харсан цагаан гэр, голдоо улаан хаалгатай." width={960} height={600} className="block aspect-[8/5] w-full bg-[#DDD4C1] object-cover" />
      {ZONES.map((zone) => {
        const option = options.find((item) => item.id === zone.id);
        if (!option) return null;
        const state = stateOf(option, answer);
        const Icon = state === 'correct' || state === 'reveal' ? Check : state === 'wrong' ? X : MapPin;
        return (
          <button
            key={zone.id}
            type="button"
            aria-disabled={!!answer}
            onClick={() => { if (!answer) onPick(zone.id); }}
            className={`absolute flex min-h-[44px] w-[29%] flex-col items-center justify-center gap-0.5 rounded-xl border px-1 py-1 text-center text-[11px] font-bold leading-tight shadow-md transition sm:flex-row sm:gap-1.5 sm:text-xs ${zone.position} ${zoneColors[state]}`}
          >
            <Icon size={14} className="shrink-0" aria-hidden="true" />
            <span>{zone.label}</span>
          </button>
        );
      })}
    </div>
  );
}
