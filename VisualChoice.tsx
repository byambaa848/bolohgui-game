import type { KeyboardEvent } from 'react';
import { ArtIcon } from '../art/Icons';
import { C, Cloud, Ger, Hills, Sky } from '../art/parts';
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

const ZONES: { id: string; label: string; x: number; y: number; w: number; h: number }[] = [
  // Seen from the front, with the door facing us: the ger's western ("баруун") side is on our left.
  { id: 'q1b', label: 'Гэрийн баруун тал', x: 10, y: 130, w: 118, h: 105 },
  { id: 'q1c', label: 'Үүдний эгц өмнө', x: 141, y: 186, w: 118, h: 55 },
  { id: 'q1a', label: 'Гэрийн зүүн тал', x: 272, y: 130, w: 118, h: 105 },
];

/** Q1: pick where to dismount, directly on the illustrated exterior. */
export function ExteriorPicker({ answer, options, onPick }: ExtProps) {
  const key = (e: KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onPick(id);
    }
  };
  return (
    <svg viewBox="0 0 400 250" role="group" aria-label="Гэрийн гадна: буух газраа сонгоно уу" className="block h-auto w-full rounded-2xl">
      <Sky><Cloud x={80} y={40} /></Sky>
      <Hills y={140} />
      <Ger cx={200} ground={178} s={1.15} />
      {ZONES.map((z) => {
        const o = options.find((x) => x.id === z.id)!;
        const st = stateOf(o, answer);
        const fill = st === 'correct' ? 'rgba(29,111,66,.35)' : st === 'wrong' ? 'rgba(185,28,28,.35)' : st === 'reveal' ? 'rgba(29,111,66,.2)' : 'rgba(255,253,248,.55)';
        const stroke = st === 'correct' || st === 'reveal' ? '#1D6F42' : st === 'wrong' ? '#B91C1C' : C.navy;
        return (
          <g
            key={z.id}
            role="button"
            tabIndex={0}
            aria-label={z.label}
            aria-disabled={!!answer}
            onClick={() => onPick(z.id)}
            onKeyDown={(e) => key(e, z.id)}
            style={{ cursor: answer ? 'default' : 'pointer' }}
          >
            <rect x={z.x} y={z.y} width={z.w} height={z.h} rx={12} fill={fill} stroke={stroke} strokeWidth={2} strokeDasharray={st === 'idle' ? '6 4' : '0'} />
            <text x={z.x + z.w / 2} y={z.y + z.h / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={800} fill={C.navy} fontFamily="Manrope, sans-serif">
              {z.label}
            </text>
            <text x={z.x + z.w / 2} y={z.y + z.h / 2 + 20} textAnchor="middle" fontSize={16}>🐎</text>
          </g>
        );
      })}
    </svg>
  );
}
