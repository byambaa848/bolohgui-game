import type { ArtKind } from '../data/types';
import { C, Person } from './parts';

// Small illustrated cards used by VisualChoice (door steps, knife positions, exit order).

function Door() {
  return (
    <g>
      <rect x={50} y={4} width={60} height={64} fill={C.terra} stroke={C.navy} strokeWidth={1.5} />
      <line x1={80} y1={4} x2={80} y2={68} stroke={C.navy} />
      <rect x={42} y={66} width={76} height={9} rx={2} fill={C.wood} stroke={C.navy} strokeWidth={1.2} />
    </g>
  );
}

function Foot({ x, y, color = C.navy }: { x: number; y: number; color?: string }) {
  return <path d={`M${x} ${y} h12 l2 -22 h-14 z M${x - 2} ${y} q20 2 24 -6 l-2 6 z`} fill={color} stroke={C.navy} strokeWidth={1} />;
}

function Plate() {
  return (
    <g>
      <ellipse cx={80} cy={50} rx={42} ry={18} fill={C.ochre} stroke={C.navy} strokeWidth={1.2} />
      <ellipse cx={80} cy={48} rx={32} ry={12} fill="#E6B655" />
    </g>
  );
}

function Knife({ x, y, rot, bladeUp = false }: { x: number; y: number; rot: number; bladeUp?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-26} y={-3.5} width={22} height={7} rx={3} fill={C.wood} stroke={C.navy} strokeWidth={1} />
      <path d={bladeUp ? 'M-4 -3.5 L34 -1 Q36 -9 30 -9 L-4 -3.5 Z' : 'M-4 -3.5 L34 0 L-4 3.5 Z'} fill="#D6DBE3" stroke={C.navy} strokeWidth={1} />
      {bladeUp && <path d="M10 -6 l4 -6 l4 6" fill="none" stroke={C.terra} strokeWidth={1.4} />}
    </g>
  );
}

function Icon({ kind }: { kind: ArtKind }) {
  switch (kind) {
    case 'step-on':
      return (<g><Door /><Foot x={74} y={72} /><path d="M72 40 l8 6 l8 -6" stroke={C.ochre} strokeWidth={2} fill="none" /></g>);
    case 'straddle':
      return (<g><Door /><Foot x={58} y={72} /><Foot x={90} y={72} /><path d="M70 40 h20" stroke={C.ochre} strokeWidth={2} /></g>);
    case 'step-over':
      return (<g><Door /><g transform="translate(0 -16)"><Foot x={72} y={52} /></g><path d="M58 38 q22 -22 44 0" stroke={'#1D6F42'} strokeWidth={2} fill="none" strokeDasharray="3 3" /></g>);
    case 'knife-flat':
      return (<g><Plate /><Knife x={42} y={80} rot={-4} /></g>);
    case 'knife-in-plate':
      return (<g><Plate /><Knife x={52} y={50} rot={8} /></g>);
    case 'knife-up':
      return (<g><Plate /><Knife x={42} y={80} rot={-4} bladeUp /></g>);
    case 'exit-me':
      return (
        <g>
          <Door />
          <Person x={80} y={80} s={0.6} color={C.terra} />
          <Person x={122} y={84} s={0.5} hat color={C.navy} />
          <path d="M62 92 h-20 m6 -5 l-6 5 l6 5" stroke={C.ochre} strokeWidth={2} fill="none" />
        </g>
      );
    case 'exit-grandpa':
      return (
        <g>
          <Door />
          <Person x={80} y={80} s={0.6} hat color={C.navy} />
          <Person x={122} y={84} s={0.5} color={C.terra} />
          <path d="M62 92 h-20 m6 -5 l-6 5 l6 5" stroke={C.ochre} strokeWidth={2} fill="none" />
        </g>
      );
    case 'exit-together':
      return (
        <g>
          <Door />
          <Person x={68} y={80} s={0.55} hat color={C.navy} />
          <Person x={96} y={80} s={0.55} color={C.terra} />
          <path d="M52 92 h-12 m6 -5 l-6 5 l6 5" stroke={C.ochre} strokeWidth={2} fill="none" />
        </g>
      );
  }
}

export function ArtIcon({ kind, label, decorative = false }: { kind: ArtKind; label: string; decorative?: boolean }) {
  return (
    <svg
      viewBox="0 0 160 100"
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': label })}
      className="block h-auto w-full rounded-xl bg-[#EFE3C8]"
    >
      <Icon kind={kind} />
    </svg>
  );
}
