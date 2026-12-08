import { useState } from 'react';
import { REFLECTION } from '../data/meta';

/** Optional, unscored reflection. The answer stays on this screen only: nothing is stored or sent. */
export function ReflectionScreen({ onBack }: { onBack: () => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <section className="anim-rise" aria-labelledby="refl-title">
      <h2 id="refl-title" className="font-display text-2xl font-extrabold">{REFLECTION.question}</h2>
      <p className="mt-1 text-sm text-navy/70">Зөв, буруу хариулт байхгүй. Хариулт тань хаана ч хадгалагдахгүй, илгээгдэхгүй.</p>
      <div role="radiogroup" aria-labelledby="refl-title" className="mt-4 grid gap-2.5">
        {REFLECTION.options.map((o, i) => (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={picked === i}
            onClick={() => setPicked(i)}
            className={`min-h-[52px] rounded-2xl border-2 px-4 py-3 text-left text-[15px] font-semibold transition ${picked === i ? 'border-navy bg-navy text-felt' : 'border-navy/15 bg-white hover:border-ochre'}`}
          >
            {o}
          </button>
        ))}
      </div>
      {picked !== null && (
        <p className="anim-rise mt-4 rounded-2xl bg-sage/50 p-4 text-[15px] leading-relaxed" role="status">{REFLECTION.conclusion}</p>
      )}
      <button type="button" onClick={onBack} className="mt-5 min-h-[48px] w-full rounded-xl border-2 border-navy/20 bg-white px-3 py-3 font-bold">
        Үр дүн рүү буцах
      </button>
    </section>
  );
}
