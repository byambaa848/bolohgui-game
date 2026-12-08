import type { ReactNode } from 'react';

export const C = {
  felt: '#F7F3EA',
  terra: '#B83B2A',
  navy: '#1E2A3A',
  ochre: '#D49A2A',
  sage: '#B9C5A0',
  wood: '#8A5A3C',
  white: '#FFFDF8',
  line: '#CBBF9F',
  skin: '#E7B98F',
  sky: '#CFE3EA',
};

/** Small repeating Mongolian-style key ornament strip (decorative). */
export function Ornament({ x, y, w, color = C.ochre }: { x: number; y: number; w: number; color?: string }) {
  const n = Math.floor(w / 10);
  const d: string[] = [];
  for (let i = 0; i < n; i++) {
    const cx = x + i * 10 + 5;
    d.push(`M${cx - 4} ${y} h4 v4 h4 v4 h-4 v-4 h-4 z`);
  }
  return <path d={d.join(' ')} fill="none" stroke={color} strokeWidth={1.2} />;
}

/** White ger seen from the front. (cx, ground) = bottom centre. */
export function Ger({ cx, ground, s = 1, door = true }: { cx: number; ground: number; s?: number; door?: boolean }) {
  return (
    <g transform={`translate(${cx} ${ground}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={78} ry={6} fill="rgba(30,42,58,0.15)" />
      <rect x={-60} y={-50} width={120} height={50} fill={C.white} stroke={C.line} strokeWidth={1.5} />
      <path d="M-72 -48 Q0 -122 72 -48 Z" fill={C.white} stroke={C.line} strokeWidth={1.5} />
      <path d="M-72 -48 Q0 -122 72 -48" fill="none" stroke={C.terra} strokeWidth={2} opacity={0.0} />
      <path d="M-40 -56 Q-26 -96 -8 -108 M40 -56 Q26 -96 8 -108 M0 -52 L0 -112" stroke={C.line} strokeWidth={1} fill="none" />
      <ellipse cx={0} cy={-112} rx={9} ry={4} fill={C.navy} opacity={0.85} />
      <line x1={-72} y1={-48} x2={72} y2={-48} stroke={C.ochre} strokeWidth={3} />
      <Ornament x={-60} y={-44} w={120} color={C.terra} />
      {door && (
        <g>
          <rect x={-15} y={-42} width={30} height={42} fill={C.terra} stroke={C.navy} strokeWidth={1.2} />
          <line x1={0} y1={-42} x2={0} y2={0} stroke={C.navy} strokeWidth={1} />
          <circle cx={-6} cy={-20} r={1.6} fill={C.ochre} />
          <circle cx={6} cy={-20} r={1.6} fill={C.ochre} />
          <path d="M-12 -36 h9 M3 -36 h9 M-12 -8 h9 M3 -8 h9" stroke={C.ochre} strokeWidth={1.4} />
          <rect x={-18} y={-4} width={36} height={5} rx={1} fill={C.wood} stroke={C.navy} strokeWidth={0.8} />
        </g>
      )}
    </g>
  );
}

export function Sky({ children, w = 400, h = 250, sunX = 330, sunY = 55, warm = false }: { children?: ReactNode; w?: number; h?: number; sunX?: number; sunY?: number; warm?: boolean }) {
  const top = warm ? '#F2C98A' : '#BFDCE6';
  const bot = warm ? '#F7E3C4' : '#F4EEDC';
  return (
    <>
      <defs>
        <linearGradient id={`sky-${warm ? 'w' : 'c'}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bot} />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#sky-${warm ? 'w' : 'c'})`} />
      <circle cx={sunX} cy={sunY} r={24} fill={C.ochre} opacity={0.35} />
      <circle cx={sunX} cy={sunY} r={15} fill={C.ochre} opacity={0.9} />
      {children}
    </>
  );
}

export function Hills({ y = 150 }: { y?: number }) {
  return (
    <>
      <path d={`M0 ${y} Q70 ${y - 40} 150 ${y - 8} T300 ${y - 14} T400 ${y - 4} V250 H0 Z`} fill={C.sage} opacity={0.75} />
      <path d={`M0 ${y + 24} Q90 ${y - 6} 190 ${y + 14} T400 ${y + 6} V250 H0 Z`} fill="#A9B98A" />
      <path d={`M0 ${y + 52} Q120 ${y + 30} 240 ${y + 48} T400 ${y + 40} V250 H0 Z`} fill="#98AB78" />
    </>
  );
}

export function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity={0.85}>
      <ellipse cx={0} cy={0} rx={20} ry={7} />
      <ellipse cx={-12} cy={-4} rx={10} ry={6} />
      <ellipse cx={10} cy={-5} rx={11} ry={7} />
    </g>
  );
}

/** Mongolian deel figure, front view. kind sets colour; hat optional. */
export function Person({ x, y, s = 1, color = C.navy, sash = C.ochre, hat = false, child = false, mouth = 'smile' }: {
  x: number; y: number; s?: number; color?: string; sash?: string; hat?: boolean; child?: boolean; mouth?: 'smile' | 'o' | 'flat';
}) {
  const k = child ? 0.75 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`}>
      <path d="M-14 -46 L14 -46 L20 0 L-20 0 Z" fill={color} stroke={C.navy} strokeWidth={1} />
      <path d="M-4 -46 L10 -24 L6 0" fill="none" stroke={sash} strokeWidth={2} />
      <rect x={-15} y={-28} width={30} height={5} fill={sash} />
      <circle cx={0} cy={-56} r={10} fill={C.skin} stroke={C.navy} strokeWidth={1} />
      {hat ? (
        <g>
          <path d="M-12 -60 Q0 -78 12 -60 Z" fill={C.terra} stroke={C.navy} strokeWidth={1} />
          <circle cx={0} cy={-71} r={2.2} fill={C.ochre} />
        </g>
      ) : (
        <path d="M-10 -58 Q0 -72 10 -58 Q0 -64 -10 -58" fill={C.navy} />
      )}
      <circle cx={-3.5} cy={-56} r={1} fill={C.navy} />
      <circle cx={3.5} cy={-56} r={1} fill={C.navy} />
      {mouth === 'smile' && <path d="M-3 -52 Q0 -49.5 3 -52" fill="none" stroke={C.navy} strokeWidth={1} />}
      {mouth === 'o' && <ellipse cx={0} cy={-51.5} rx={1.8} ry={2.2} fill={C.navy} />}
      {mouth === 'flat' && <line x1={-2.5} y1={-51.5} x2={2.5} y2={-51.5} stroke={C.navy} strokeWidth={1} />}
    </g>
  );
}

export function Horse({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={26} ry={3} fill="rgba(30,42,58,0.18)" />
      <path d="M-22 -22 Q-20 -34 -4 -34 L14 -34 Q22 -34 24 -44 L30 -52 L35 -48 L31 -36 Q28 -26 18 -22 L18 0 L13 0 L12 -18 L-6 -18 L-7 0 L-12 0 L-14 -16 L-19 0 L-24 0 Z" fill="#7A4A2B" stroke={C.navy} strokeWidth={1} />
      <path d="M24 -46 Q18 -44 16 -34" fill="none" stroke={C.navy} strokeWidth={2.2} />
      <path d="M-22 -26 Q-32 -20 -30 -6" fill="none" stroke={C.navy} strokeWidth={2} />
      <circle cx={31} cy={-47} r={1} fill={C.felt} />
    </g>
  );
}

/** Lattice wall (khana) pattern. */
export function Lattice({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const lines: string[] = [];
  const step = 16;
  for (let i = -h; i < w; i += step) {
    lines.push(`M${x + i} ${y} L${x + i + h} ${y + h}`);
    lines.push(`M${x + i + h} ${y} L${x + i} ${y + h}`);
  }
  return (
    <g>
      <clipPath id={`lat-${x}-${y}-${w}`}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <rect x={x} y={y} width={w} height={h} fill="#E9DFC8" />
      <path d={lines.join(' ')} stroke={C.wood} strokeWidth={2} opacity={0.55} clipPath={`url(#lat-${x}-${y}-${w})`} />
    </g>
  );
}

export function Bowl({ x, y, s = 1, fill = '#D9B58A', rim = C.white }: { x: number; y: number; s?: number; fill?: string; rim?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-28 -22 Q-28 6 0 6 Q28 6 28 -22 Z" fill={rim} stroke={C.navy} strokeWidth={1.5} />
      <ellipse cx={0} cy={-22} rx={28} ry={7} fill={rim} stroke={C.navy} strokeWidth={1.5} />
      <ellipse cx={0} cy={-22} rx={24} ry={5} fill={fill} />
      <path d="M-16 -2 Q0 8 16 -2" fill="none" stroke={C.terra} strokeWidth={1.4} />
      <rect x={-8} y={5} width={16} height={4} rx={1} fill={C.wood} />
    </g>
  );
}
