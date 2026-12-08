import farewell from './images/farewell.webp';

export interface CardData {
  name: string;
  score: number;
  rank: string;
  rankMessage: string;
  url?: string;
}

export const POSTER_WIDTH = 1080;
export const POSTER_HEIGHT = 1350;

const INK = '#21382e';
const PAPER = '#fcf6ea';
const GOLD = '#f0c77c';
const WARM_INK = '#75502c';
const HERO_HEIGHT = 700;
const FOOTER_TOP = 1062;

function loadPhoto(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const photo = new Image();
    photo.onload = () => resolve(photo);
    photo.onerror = () => resolve(null);
    photo.src = farewell;
  });
}

function drawHero(ctx: CanvasRenderingContext2D, photo: HTMLImageElement | null) {
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, POSTER_WIDTH, HERO_HEIGHT);
  if (photo) {
    const scale = Math.max(POSTER_WIDTH / photo.naturalWidth, HERO_HEIGHT / photo.naturalHeight);
    const width = photo.naturalWidth * scale;
    const height = photo.naturalHeight * scale;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, POSTER_WIDTH, HERO_HEIGHT);
    ctx.clip();
    ctx.drawImage(photo, (POSTER_WIDTH - width) / 2, (HERO_HEIGHT - height) / 2, width, height);
    ctx.restore();
  }

  const shade = ctx.createLinearGradient(0, 0, 0, HERO_HEIGHT);
  shade.addColorStop(0, 'rgba(13, 31, 24, .97)');
  shade.addColorStop(.33, 'rgba(13, 31, 24, .64)');
  shade.addColorStop(.72, 'rgba(13, 31, 24, 0)');
  shade.addColorStop(1, 'rgba(13, 31, 24, .24)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, POSTER_WIDTH, HERO_HEIGHT);

  ctx.fillStyle = PAPER;
  ctx.font = '900 98px Montserrat, Manrope, sans-serif';
  ctx.fillText('БОЛОХГҮЙ!', 80, 164, 920);

  ctx.fillStyle = GOLD;
  ctx.font = '700 32px Manrope, Montserrat, sans-serif';
  ctx.fillText('Монгол айлд зочлох 10 сорилт', 85, 218, 900);
}

function drawFrame(ctx: CanvasRenderingContext2D) {
  ctx.strokeStyle = 'rgba(213, 170, 107, .76)';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, POSTER_WIDTH - 56, POSTER_HEIGHT - 56);

  for (const x of [43, POSTER_WIDTH - 43]) {
    for (const y of [43, POSTER_HEIGHT - 43]) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(x < POSTER_WIDTH / 2 ? 1 : -1, y < POSTER_HEIGHT / 2 ? 1 : -1);
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 43);
      ctx.lineTo(0, 0);
      ctx.lineTo(43, 0);
      ctx.lineTo(43, 13);
      ctx.lineTo(13, 13);
      ctx.lineTo(13, 43);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
  }
}

function drawMedallion(ctx: CanvasRenderingContext2D, score: number) {
  const x = 836;
  const y = 729;
  const radius = 120;
  ctx.fillStyle = PAPER;
  ctx.beginPath();
  ctx.arc(x, y, radius + 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = 6;
  ctx.strokeStyle = '#587365';
  ctx.beginPath();
  ctx.arc(x, y, radius - 12, 0, Math.PI * 2);
  ctx.stroke();
  if (score > 0) {
    ctx.strokeStyle = GOLD;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x, y, radius - 12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * score / 10);
    ctx.stroke();
  }

  ctx.fillStyle = PAPER;
  ctx.font = '900 84px Montserrat, Manrope, sans-serif';
  const numberWidth = ctx.measureText(String(score)).width;
  ctx.font = '700 34px Manrope, Montserrat, sans-serif';
  const suffixWidth = ctx.measureText('/10').width;
  const left = x - (numberWidth + suffixWidth + 3) / 2;
  ctx.fillStyle = GOLD;
  ctx.fillText('/10', left + numberWidth + 3, y + 18);
  ctx.font = '900 84px Montserrat, Manrope, sans-serif';
  ctx.fillStyle = PAPER;
  ctx.fillText(String(score), left, y + 18);
  ctx.textAlign = 'center';
  ctx.font = '700 22px Manrope, Montserrat, sans-serif';
  ctx.fillText('Ёсны оноо', x, y + 55);
  ctx.textAlign = 'left';
}

export async function renderCard(canvas: HTMLCanvasElement, data: CardData): Promise<void> {
  const [photo] = await Promise.all([
    loadPhoto(),
    Promise.all([
      document.fonts.load('900 98px Montserrat', 'БОЛОХГҮЙ! ӨҮөү'),
      document.fonts.load('700 32px Manrope', 'Монгол айлд зочлох ӨҮөү'),
      document.fonts.load('500 32px Manrope', 'Монгол айлд зочлох ӨҮөү'),
    ]).catch(() => undefined),
  ]);
  canvas.width = POSTER_WIDTH;
  canvas.height = POSTER_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas дэмжигдэхгүй байна.');

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, POSTER_WIDTH, POSTER_HEIGHT);
  drawHero(ctx, photo);
  ctx.fillStyle = '#bf9658';
  ctx.fillRect(0, HERO_HEIGHT, POSTER_WIDTH, 4);
  ctx.fillStyle = WARM_INK;
  ctx.font = '700 39px Manrope, Montserrat, sans-serif';
  ctx.fillText(data.name, 84, 809, 595);

  ctx.fillStyle = INK;
  ctx.font = '900 65px Montserrat, Manrope, sans-serif';
  ctx.fillText(data.rank, 80, 895, 910);
  ctx.fillStyle = '#4d5a49';
  ctx.font = '500 35px Manrope, Montserrat, sans-serif';
  ctx.fillText(data.rankMessage, 84, 973, 907);
  drawMedallion(ctx, data.score);

  ctx.fillStyle = INK;
  ctx.fillRect(0, FOOTER_TOP, POSTER_WIDTH, POSTER_HEIGHT - FOOTER_TOP);
  ctx.fillStyle = GOLD;
  ctx.fillRect(0, FOOTER_TOP, POSTER_WIDTH, 3);
  ctx.textAlign = 'center';
  ctx.fillStyle = PAPER;
  ctx.font = '700 39px Manrope, Montserrat, sans-serif';
  const challengeY = data.url ? 1141 : 1171;
  ctx.fillText('Чи Монгол айлд ганц ч цээр', POSTER_WIDTH / 2, challengeY, 880);
  ctx.fillText('зөрчилгүй зочилж чадах уу?', POSTER_WIDTH / 2, challengeY + 52, 880);

  if (data.url) {
    const { host, pathname, search } = new URL(data.url);
    const address = host + (pathname === '/' ? '' : pathname) + search;
    ctx.fillStyle = GOLD;
    ctx.font = '700 31px Manrope, Montserrat, sans-serif';
    ctx.fillText(address, POSTER_WIDTH / 2, 1265, 880);
  }
  drawFrame(ctx);
}
