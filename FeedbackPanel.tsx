import { useEffect, useRef } from 'react';
import { ArrowRight, BookMarked, CheckCircle2, Info, XCircle } from 'lucide-react';
import { CHARACTERS } from '../data/meta';
import { BOOK_REF, type Scenario } from '../data/types';

interface Props {
  scenario: Scenario;
  correct: boolean;
  reaction: string;
  nextLabel?: string;
  onNext: () => void;
}

export function FeedbackPanel({ scenario, correct, reaction, nextLabel = 'Цааш аялъя', onNext }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const who = CHARACTERS[scenario.reactor];

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, []);

  const tone = correct ? 'border-good bg-good/5' : 'border-bad bg-bad/5';
  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-live="polite"
      aria-label="Хариултын тайлбар"
      className={`anim-rise mt-4 rounded-2xl border-2 p-4 outline-none ${tone}`}
    >
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-2xl shadow-sm" aria-hidden="true">
          {who.emoji}
        </span>
        <div className="min-w-0">
          <p className={`flex items-center gap-1.5 text-sm font-extrabold ${correct ? 'text-good' : 'text-bad'}`}>
            {correct ? <CheckCircle2 size={16} aria-hidden="true" /> : <XCircle size={16} aria-hidden="true" />}
            {correct ? 'Зөв хариуллаа' : 'Энэ удаад оноо аваагүй'} · {who.name}
          </p>
          <p className="mt-1 text-[15px] font-semibold leading-snug">“{reaction}”</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-white p-3 text-[14px] leading-relaxed">
        <p className="text-xs font-bold uppercase tracking-wide text-navy/60">Уламжлалт зөв үйлдэл</p>
        <p className="mt-0.5 font-bold">{scenario.correctAction}</p>

        <h3 className="mt-3 text-sm font-extrabold text-terracotta">Яагаад болохгүй гэж?</h3>
        <p className="mt-0.5">{scenario.explanation}</p>

        {scenario.modernNote && (
          <p className="mt-2 flex gap-1.5 rounded-lg bg-sage/40 p-2 text-[13px]">
            <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{scenario.modernNote}</span>
          </p>
        )}
      </div>

      <div className="mt-3 space-y-1 text-[12.5px] text-navy/75">
        <p>
          <span className="rounded-full bg-ochre/25 px-2 py-0.5 font-bold text-navy">{scenario.categoryLabel}</span>
        </p>
        <p className="flex gap-1.5">
          <BookMarked size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            {BOOK_REF} <strong>PDF х. {scenario.page}</strong>
          </span>
        </p>
      </div>

      <button
        type="button"
        onClick={onNext}
        className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-4 py-3 text-base font-extrabold text-felt shadow transition hover:brightness-110 active:scale-[0.99]"
      >
        {nextLabel} <ArrowRight size={18} aria-hidden="true" />
      </button>
    </section>
  );
}
