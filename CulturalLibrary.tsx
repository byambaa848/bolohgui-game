import { useMemo, useState } from 'react';
import { CUSTOMS } from '../data/customs';
import { LIBRARY_DISCLAIMER } from '../data/meta';
import { ALL_CATEGORIES, BOOK_REF, type Category } from '../data/types';

export function CulturalLibrary() {
  const [active, setActive] = useState<Category | null>(null);
  const list = useMemo(() => (active ? CUSTOMS.filter((c) => c.categories.includes(active)) : CUSTOMS), [active]);

  return (
    <section aria-labelledby="lib-title">
      <h2 id="lib-title" className="font-display text-2xl font-extrabold">Цээрийн учир</h2>
      <p className="mt-1 text-sm text-navy/75">Тоглоомд тааралдсан бүх цээрийг эх сурвалж, хуудастай нь эндээс эргэн харна уу.</p>

      <p className="mt-3 rounded-xl border border-ochre/50 bg-[#FFF6DF] p-3 text-[13px] leading-relaxed">{LIBRARY_DISCLAIMER}</p>

      <div className="-mx-1 mt-4 flex flex-wrap gap-2" role="group" aria-label="Ангилал шүүх">
        <button type="button" onClick={() => setActive(null)} aria-pressed={active === null} className={chip(active === null)}>
          Бүгд ({CUSTOMS.length})
        </button>
        {ALL_CATEGORIES.map((c) => (
          <button key={c} type="button" onClick={() => setActive(c)} aria-pressed={active === c} className={chip(active === c)}>
            {c} ({CUSTOMS.filter((x) => x.categories.includes(c)).length})
          </button>
        ))}
      </div>

      <ul className="mt-4 grid gap-3">
        {list.map((c) => (
          <li key={c.id}>
            <details className="group rounded-2xl border border-navy/10 bg-white p-3.5 shadow-sm">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 font-extrabold">
                <span>{c.name}</span>
                <span className="shrink-0 rounded-full bg-navy/10 px-2 py-0.5 text-xs font-bold">х. {c.page}</span>
              </summary>
              <div className="mt-2 space-y-2.5 text-[14px] leading-relaxed">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-navy/55">Ямар үйлдлийг цээрлэдэг вэ?</p>
                  <p>{c.avoided}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-navy/55">Номд хэрхэн тайлбарласан бэ?</p>
                  <p>{c.bookSays}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {c.categories.map((cat) => (
                    <span key={cat} className="rounded-full bg-sage/60 px-2 py-0.5 text-xs font-bold">{cat}</span>
                  ))}
                  {!c.core && <span className="rounded-full bg-ochre/30 px-2 py-0.5 text-xs font-bold">Нэмэлт</span>}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-navy/55">Эх сурвалж</p>
                  <p className="text-[13px]">{BOOK_REF} <strong>PDF х. {c.page}</strong></p>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}

const chip = (on: boolean) =>
  `min-h-[40px] rounded-full border-2 px-3 py-1.5 text-[13px] font-bold transition ${on ? 'border-navy bg-navy text-felt' : 'border-navy/20 bg-white hover:border-ochre'}`;
