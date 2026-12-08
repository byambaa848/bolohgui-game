import { useEffect, useRef, useState } from 'react';
import { Download, Share2 } from 'lucide-react';
import { publicUrl, shareText } from '../lib/game';
import { POSTER_HEIGHT, POSTER_WIDTH, renderCard, type CardData } from '../art/resultPoster';

interface Props {
  data: Omit<CardData, 'url'>;
}

export function ShareCardGenerator({ data: { name, score, rank, rankMessage } }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [image, setImage] = useState<Blob | null>(null);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err' | 'info'; msg: string } | null>(null);
  const [rendering, setRendering] = useState(true);
  const [fallbackText, setFallbackText] = useState<string | null>(null);
  const url = typeof window !== 'undefined' ? publicUrl(window.location) : undefined;
  const text = shareText(score, rank, url);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let alive = true;
    setImage(null);
    setRendering(true);
    const poster = document.createElement('canvas');
    renderCard(poster, { name, score, rank, rankMessage, url })
      .then(() => {
        if (!alive) return null;
        canvas.getContext('2d')?.drawImage(poster, 0, 0);
        return new Promise<Blob | null>((resolve) => poster.toBlob(resolve, 'image/png'));
      })
      .then((blob) => {
        if (!alive) return;
        if (!blob) throw new Error('PNG үүсгэж чадсангүй.');
        setImage(blob);
      })
      .catch(() => alive && setStatus({ kind: 'err', msg: 'Үр дүнгийн зургийг үүсгэж чадсангүй.' }))
      .finally(() => alive && setRendering(false));
    return () => {
      alive = false;
    };
  }, [name, score, rank, rankMessage, url]);

  const download = () => {
    if (!image) return;
    setFallbackText(null);
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(image);
      a.download = 'bolohgui-result.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      setStatus({ kind: 'info', msg: 'PNG файлыг татах үйлдлийг эхлүүллээ. Татагдаагүй бол зургийг удаан дарж хадгална уу.' });
    } catch (e) {
      setStatus({ kind: 'err', msg: `Зургийг хадгалж чадсангүй: ${(e as Error).message}` });
    }
  };

  const share = async () => {
    setFallbackText(null);
    try {
      if (typeof navigator.share === 'function') {
        const payload = { text: shareText(score, rank), url };
        const withImage = image && { ...payload, files: [new File([image], 'bolohgui-result.png', { type: 'image/png' })] };
        await navigator.share(withImage && navigator.canShare?.(withImage) ? withImage : payload);
        setStatus(null);
        return;
      }
    } catch (e) {
      if ((e as DOMException).name === 'AbortError') {
        setStatus({ kind: 'info', msg: 'Хуваалцахыг цуцаллаа.' });
        return;
      }
      /* otherwise fall through to clipboard */
    }
    try {
      await navigator.clipboard.writeText(text);
      setStatus({ kind: 'ok', msg: 'Хуваалцах текстийг хууллаа. Найздаа өөрөө илгээнэ үү.' });
    } catch {
      setStatus({ kind: 'err', msg: 'Автоматаар хуулж чадсангүй. Доорх текстийг гараар хуулна уу.' });
      setFallbackText(text);
    }
  };

  return (
    <div>
      <div className="overflow-hidden rounded-xl bg-[#21382e] shadow-[0_7px_18px_#342a2424]">
        <canvas
          ref={canvasRef}
          className="block h-auto w-full"
          width={POSTER_WIDTH}
          height={POSTER_HEIGHT}
          role="img"
          aria-label={`Үр дүнгийн карт: ${name}, ${score}/10, ${rank}`}
        />
      </div>
      {rendering && <p className="mt-1 text-center text-xs text-navy/60">Карт зурж байна…</p>}
      <div className="mt-3 grid gap-2.5 min-[420px]:grid-cols-2">
        <button type="button" onClick={download} disabled={!image} className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#beaa85] bg-white/65 px-3 py-3 text-sm font-extrabold text-[#21382e] transition hover:bg-white active:scale-[0.99] disabled:opacity-50">
          <Download size={18} aria-hidden="true" /> Үр дүнгээ зургаар хадгалах
        </button>
        <button type="button" onClick={share} className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#21382e] px-3 py-3 text-sm font-extrabold text-[#fff2d3] transition hover:bg-[#2f4c3d] active:scale-[0.99]">
          <Share2 size={18} aria-hidden="true" /> Найзаа сорих
        </button>
      </div>
      <div aria-live="polite" className="mt-2 min-h-[1.25rem] text-sm">
        {status && <p className={status.kind === 'err' ? 'font-semibold text-bad' : status.kind === 'ok' ? 'font-semibold text-good' : 'text-navy/75'}>{status.msg}</p>}
        {fallbackText && <textarea aria-label="Хуваалцах текст" readOnly value={fallbackText} onFocus={(e) => e.currentTarget.select()} className="mt-2 w-full rounded-lg border border-navy/20 bg-white p-2 text-sm" rows={4} />}
      </div>
    </div>
  );
}
