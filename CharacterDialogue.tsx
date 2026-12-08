import { CHARACTERS } from '../data/meta';
import type { CharId } from '../data/types';

interface Props {
  who: CharId;
  line: string;
  className?: string;
}

export function CharacterDialogue({ who, line, className = '' }: Props) {
  const c = CHARACTERS[who];
  return (
    <figure className={`flex items-start gap-3 ${className}`}>
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 text-2xl"
        style={{ borderColor: c.color, background: '#FFFDF8' }}
        aria-hidden="true"
      >
        {c.emoji}
      </span>
      <div className="min-w-0">
        <figcaption className="text-xs font-bold uppercase tracking-wide" style={{ color: c.color }}>
          {c.name}
        </figcaption>
        <blockquote className="relative mt-1 rounded-2xl rounded-tl-sm border border-navy/10 bg-white px-3.5 py-2.5 text-[15px] leading-snug shadow-sm">
          “{line}”
        </blockquote>
      </div>
    </figure>
  );
}
