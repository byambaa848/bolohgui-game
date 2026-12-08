import { ArrowRight, BookOpen, Lock, Mountain, Sparkles, Sunrise } from 'lucide-react';
import { SceneArt } from '../art/Scenes';

const upcoming = [
  { title: 'Цагаан сарын сорилт', description: 'Битүүний орой, шинийн нэгэн, золголт.', Icon: Sunrise, color: 'bg-[#F7E4CC] text-[#8A4525]' },
  { title: 'Хангай дэлхийн цээр', description: 'Ус, газар, уул, ан амьтан, мал сүрэг.', Icon: Mountain, color: 'bg-[#DFE6D7] text-[#3A5836]' },
  { title: 'Эмээгийн хэлдэг болохгүй', description: 'Гэрт исгэрэх, аяга хөмрөх, ном дээгүүр алхах зэрэг өдөр тутмын цээр.', Icon: BookOpen, color: 'bg-[#F5E0D9] text-[#8C392A]' },
  { title: 'Домын нууц', description: 'Санаандгүй цээр зөрчвөл хэрхэн арилгадаг тухай уламжлалт мэдлэг.', Icon: Sparkles, color: 'bg-[#E3E6F0] text-[#414C78]' },
];

export function ChaptersScreen({ best, onStart }: { best: number | null; onStart: () => void }) {
  return (
    <div className="anim-rise">
      <h1 className="font-display text-3xl font-black text-navy">Аяллын бүлгүүд</h1>
      <section className="mt-5 overflow-hidden rounded-3xl bg-navy text-felt shadow-lg" aria-labelledby="chapter-one">
        <SceneArt scene="countryside" />
        <div className="p-5">
          <p className="text-sm font-bold text-ochre">1-р бүлэг</p>
          <h2 id="chapter-one" className="mt-1 font-display text-2xl font-black">Айлд зочлох ёс</h2>
          <p className="mt-1 text-sm text-felt/80">Босго, суудал, цай, идээ, зочлох ёс.</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" onClick={onStart} className="flex min-h-[48px] items-center gap-2 rounded-xl bg-ochre px-4 font-extrabold text-navy transition hover:brightness-110">
              {best === null ? 'Бүлгийг тоглох' : 'Дахин тоглох'} <ArrowRight size={18} aria-hidden="true" />
            </button>
            {best !== null && <p className="text-sm font-semibold text-felt/80">Дээд оноо {best}/10</p>}
          </div>
        </div>
      </section>

      <h2 className="mb-3 mt-6 font-display text-xl font-extrabold">Дараагийн хувилбар</h2>
      <ol start={2} className="grid gap-3 min-[480px]:grid-cols-2">
        {upcoming.map(({ title, description, Icon, color }, index) => (
          <li key={title} className="rounded-2xl border border-navy/10 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${color}`}><Icon size={21} aria-hidden="true" /></span>
              <span className="flex items-center gap-1 text-xs font-semibold text-navy/70"><Lock size={13} aria-hidden="true" /> {index + 2}-р бүлэг</span>
            </div>
            <h3 className="mt-3 font-display text-base font-extrabold">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-navy/75">{description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
