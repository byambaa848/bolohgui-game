import { useEffect, useRef, useState } from 'react';
import { Download, Share2 } from 'lucide-react';
import { publicUrl, shareText } from '../lib/game';

export interface CardData {
  name: string;
  score: number;
  rank: string;
  rankMessage: string;
  url?: string;
}

const W = 1080;
const H = 1350;
const COL = { felt: '#F7F3EA', terra: '#B83B2A', navy: '#1E2A3A', ochre: '#D49A2A', sage: '#B9C5A0', wood: '#8A5A3C' };

/** Wrap text to a max width; very long words are broken by character so nothing overflows. */
export function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const para of text.split('\n')) {
    let line = '';
    for (const word of para.split(/\s+/).filter(Boolean)) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width <= maxWidth) {
        line = test;
        continue;
      }
      if (line) lines.push(line);
      line = '';
      if (ctx.measureText(word).width <= maxWidth) {
        line = word;
      } else {
        let chunk = '';
        for (const ch of Array.from(word)) {
          if (ctx.measureText(chunk + ch).width > maxWidth) {
            lines.push(chunk);
            chunk = ch;
          } else chunk += ch;
        }
        line = chunk;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

function drawBorder(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = COL.terra;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = COL.felt;
  ctx.fillRect(34, 34, W - 68, H - 68);
  ctx.strokeStyle = COL.ochre;
  ctx.lineWidth = 6;
  ctx.strokeRect(52, 52, W - 104, H - 104);
  // key-pattern (хээ) strip around the inner frame
  ctx.strokeStyle = COL.terra;
  ctx.lineWidth = 3;
  const step = 36;
  const draw = (x: number, y: number, dx: number, dy: number) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx * 12, y + dy * 12);
    ctx.lineTo(x + dx * 12 - dy * 12, y + dy * 12 + dx * 12);
    ctx.lineTo(x + dx * 24 - dy * 12, y + dy * 24 + dx * 12);
    ctx.stroke();
  };
  for (let x = 84; x < W - 100; x += step) {
    draw(x, 72, 1, 0);
    draw(x, H - 84, 1, 0);
  }
  for (let y = 100; y < H - 110; y += step) {
    draw(72, y, 0, 1);
    draw(W - 84, y, 0, 1);
  }
}

function drawGer(ctx: CanvasRenderingContext2D, cx: number, base: number, s: number) {
  ctx.save();
  ctx.translate(cx, base);
  ctx.scale(s, s);
  // hills
  ctx.fillStyle = COL.sage;
  ctx.beginPath();
  ctx.moveTo(-330, 0);
  ctx.quadraticCurveTo(-200, -90, -60, -20);
  ctx.quadraticCurveTo(100, -80, 330, 0);
  ctx.closePath();
  ctx.fill();
  // sun
  ctx.fillStyle = 'rgba(212,154,42,.35)';
  ctx.beginPath();
  ctx.arc(230, -110, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COL.ochre;
  ctx.beginPath();
  ctx.arc(230, -110, 30, 0, Math.PI * 2);
  ctx.fill();
  // body
  ctx.fillStyle = '#FFFDF8';
  ctx.strokeStyle = '#CBBF9F';
  ctx.lineWidth = 3;
  ctx.fillRect(-120, -100, 240, 100);
  ctx.strokeRect(-120, -100, 240, 100);
  ctx.beginPath();
  ctx.moveTo(-144, -96);
  ctx.quadraticCurveTo(0, -244, 144, -96);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = COL.navy;
  ctx.beginPath();
  ctx.ellipse(0, -168, 16, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COL.ochre;
  ctx.fillRect(-144, -100, 288, 6);
  // door
  ctx.fillStyle = COL.terra;
  ctx.strokeStyle = COL.navy;
  ctx.lineWidth = 2.5;
  ctx.fillRect(-30, -84, 60, 84);
  ctx.strokeRect(-30, -84, 60, 84);
  ctx.beginPath();
  ctx.moveTo(0, -84);
  ctx.lineTo(0, 0);
  ctx.stroke();
  ctx.fillStyle = COL.wood;
  ctx.fillRect(-36, -8, 72, 10);
  ctx.restore();
}

export async function renderCard(canvas: HTMLCanvasElement, d: CardData): Promise<void> {
  canvas.width = W;
  canvas.height = H;
  // make sure Cyrillic webfonts are really loaded before drawing
  try {
    await Promise.all([
      document.fonts.load('900 96px Montserrat', 'БОЛОХГҮЙ'),
      document.fonts.load('800 40px Manrope', 'Өүүү'),
      document.fonts.load('500 32px Manrope', 'Өүүү'),
    ]);
    await document.fonts.ready;
  } catch {
    /* fall back to system fonts */
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas дэмжигдэхгүй байна.');

  drawBorder(ctx);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = COL.navy;
  ctx.font = '900 128px Montserrat, Manrope, sans-serif';
  ctx.fillText('БОЛОХГҮЙ!', W / 2, 220);
  ctx.fillStyle = COL.terra;
  ctx.font = '700 36px Manrope, Montserrat, sans-serif';
  ctx.fillText('Монгол айлд зочлох 10 сорилт', W / 2, 282);

  drawGer(ctx, W / 2, 560, 1.45);

  // player name (wrapped, shrinks for long names)
  ctx.fillStyle = COL.navy;
  let size = 56;
  let nameLines: string[] = [];
  for (; size >= 34; size -= 4) {
    ctx.font = `800 ${size}px Manrope, Montserrat, sans-serif`;
    nameLines = wrapLines(ctx, d.name, W - 260);
    if (nameLines.length <= 1) break;
  }
  nameLines = nameLines.slice(0, 2);
  let y = 650;
  for (const l of nameLines) {
    ctx.fillText(l, W / 2, y);
    y += size + 6;
  }

  // score
  ctx.fillStyle = COL.terra;
  ctx.font = '900 190px Montserrat, Manrope, sans-serif';
  ctx.fillText(`${d.score}/10`, W / 2, y + 150);
  ctx.fillStyle = COL.navy;
  ctx.font = '700 30px Manrope, Montserrat, sans-serif';
  ctx.fillText('Ёсны оноо', W / 2, y + 196);

  // rank ribbon
  const ry = y + 236;
  ctx.fillStyle = COL.navy;
  ctx.fillRect(170, ry, W - 340, 92);
  ctx.fillStyle = COL.ochre;
  ctx.font = '800 54px Montserrat, Manrope, sans-serif';
  ctx.fillText(`«${d.rank}»`, W / 2, ry + 64);

  // rank message
  ctx.fillStyle = COL.navy;
  ctx.font = '500 30px Manrope, Montserrat, sans-serif';
  let my = ry + 150;
  for (const l of wrapLines(ctx, d.rankMessage, W - 260).slice(0, 3)) {
    ctx.fillText(l, W / 2, my);
    my += 42;
  }

  // challenge
  ctx.fillStyle = COL.terra;
  ctx.font = '800 36px Manrope, Montserrat, sans-serif';
  const ch = wrapLines(ctx, 'Чи Монгол айлд ганц ч цээр зөрчилгүй зочилж чадах уу?', W - 240);
  my = Math.max(my + 24, 1130);
  for (const l of ch) {
    ctx.fillText(l, W / 2, my);
    my += 48;
  }

  if (d.url) {
    ctx.fillStyle = COL.navy;
    ctx.font = '600 26px Manrope, Montserrat, sans-serif';
    const u = wrapLines(ctx, d.url, W - 260).slice(0, 1);
    ctx.fillText(u[0] ?? '', W / 2, H - 100);
  }
}

interface Props {
  data: Omit<CardData, 'url'>;
}

export function ShareCardGenerator({ data }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err' | 'info'; msg: string } | null>(null);
  const [rendering, setRendering] = useState(true);
  const [fallbackText, setFallbackText] = useState<string | null>(null);
  const url = typeof window !== 'undefined' ? publicUrl(window.location) : undefined;
  const text = shareText(data.score, data.rank, url);

  useEffect(() => {
    let alive = true;
    setRendering(true);
    if (canvasRef.current) {
      renderCard(canvasRef.current, { ...data, url })
        .catch((e) => alive && setStatus({ kind: 'err', msg: `Зураг зурахад алдаа гарлаа: ${(e as Error).message}` }))
        .finally(() => alive && setRendering(false));
    }
    return () => {
      alive = false;
    };
  }, [data.name, data.score, data.rank, data.rankMessage, url]); // eslint-disable-line react-hooks/exhaustive-deps

  const toBlob = () =>
    new Promise<Blob | null>((res) => {
      const c = canvasRef.current;
      if (!c) return res(null);
      c.toBlob((b) => res(b), 'image/png');
    });

  const download = async () => {
    setFallbackText(null);
    try {
      const blob = await toBlob();
      if (!blob) throw new Error('PNG үүсгэж чадсангүй.');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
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
        const blob = await toBlob();
        const file = blob ? new File([blob], 'bolohgui-result.png', { type: 'image/png' }) : null;
        const withFile = file && navigator.canShare?.({ files: [file] });
        await navigator.share(withFile ? { text, files: [file!] } : url ? { text, url } : { text });
        setStatus({ kind: 'ok', msg: 'Хуваалцах цонх нээгдэж, илгээлт дууслаа.' });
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
      <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow">
        <canvas
          ref={canvasRef}
          className="block h-auto w-full"
          style={{ aspectRatio: '1080 / 1350' }}
          role="img"
          aria-label={`Үр дүнгийн карт: ${data.name}, ${data.score}/10, ${data.rank}`}
        />
      </div>
      {rendering && <p className="mt-1 text-center text-xs text-navy/60">Карт зурж байна…</p>}
      <div className="mt-3 grid gap-2.5 min-[420px]:grid-cols-2">
        <button type="button" onClick={download} className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-navy px-3 py-3 text-sm font-extrabold text-felt active:scale-[0.99]">
          <Download size={18} aria-hidden="true" /> Үр дүнгээ зургаар хадгалах
        </button>
        <button type="button" onClick={share} className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-terracotta px-3 py-3 text-sm font-extrabold text-felt active:scale-[0.99]">
          <Share2 size={18} aria-hidden="true" /> Найзаа сорих
        </button>
      </div>
      <div aria-live="polite" className="mt-2 min-h-[1.25rem] text-sm">
        {status && <p className={status.kind === 'err' ? 'font-semibold text-bad' : status.kind === 'ok' ? 'font-semibold text-good' : 'text-navy/75'}>{status.msg}</p>}
        {fallbackText && <textarea readOnly value={fallbackText} onFocus={(e) => e.currentTarget.select()} className="mt-2 w-full rounded-lg border border-navy/20 bg-white p-2 text-sm" rows={4} />}
      </div>
    </div>
  );
}
