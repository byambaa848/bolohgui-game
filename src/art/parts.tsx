export const C = {
  terra: '#B83B2A',
  navy: '#1E2A3A',
  ochre: '#D49A2A',
  wood: '#8A5A3C',
  line: '#CBBF9F',
  skin: '#E7B98F',
};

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
