import type { KeyboardEvent } from 'react';
import { C } from '../art/parts';
import type { Option } from '../data/types';
import { stateOf } from './VisualChoice';

interface Props {
  options: Option[];
  answer?: string;
  onPick: (id: string) => void;
}

// Simplified top-down ger plan (schematic, not to scale).
// Entrance at the bottom; khoimor (honoured area) opposite it, with the shrine against the far wall;
// hearth in the centre between the two toono pillars.
const SPOTS = [
  { id: 'q3b', label: 'Хоймор', cx: 180, cy: 92, rx: 52, ry: 22 },
  { id: 'q3c', label: 'Бурхан шүтээн', cx: 180, cy: 46, rx: 46, ry: 16 },
  { id: 'q3a', label: 'Эздийн урьсан суудал', cx: 284, cy: 180, rx: 46, ry: 34 },
];

export function GerFloorPlan({ options, answer, onPick }: Props) {
  const key = (e: KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onPick(id);
    }
  };
  return (
    <svg viewBox="0 0 360 330" role="group" aria-label="Гэрийн дээрээс харсан зураг: суух газраа сонгоно уу" className="block h-auto w-full rounded-2xl bg-[#EFE3C8]">
      {/* walls */}
      <circle cx={180} cy={170} r={140} fill="#F3E9D0" stroke={C.wood} strokeWidth={8} />
      <circle cx={180} cy={170} r={128} fill="none" stroke={C.line} strokeWidth={1.5} strokeDasharray="5 5" />
      {/* door gap + threshold */}
      <rect x={156} y={298} width={48} height={22} fill="#EFE3C8" />
      <rect x={156} y={306} width={48} height={8} fill={C.terra} stroke={C.navy} strokeWidth={1.2} />
      <text x={180} y={327} textAnchor="middle" fontSize={11} fontWeight={800} fill={C.navy}>Үүд</text>
      {/* khoimor zone (tinted) */}
      <ellipse cx={180} cy={72} rx={92} ry={46} fill={C.ochre} opacity={0.12} />
      {/* hearth + pillars */}
      <circle cx={180} cy={170} r={22} fill="#3B4656" stroke={C.navy} strokeWidth={2} />
      <circle cx={180} cy={170} r={9} fill={C.ochre} />
      <text x={180} y={206} textAnchor="middle" fontSize={11} fontWeight={800} fill={C.navy}>Голомт</text>
      <circle cx={140} cy={150} r={6} fill={C.terra} stroke={C.navy} />
      <circle cx={220} cy={150} r={6} fill={C.terra} stroke={C.navy} />
      <circle cx={140} cy={192} r={6} fill={C.terra} stroke={C.navy} />
      <circle cx={220} cy={192} r={6} fill={C.terra} stroke={C.navy} />
      <text x={130} y={147} textAnchor="end" fontSize={10} fontWeight={700} fill={C.navy} opacity={0.8}>багана</text>
      {/* host figure inviting */}
      <text x={284} y={232} textAnchor="middle" fontSize={16}>👵</text>
      {/* hotspots */}
      {SPOTS.map((sp) => {
        const o = options.find((x) => x.id === sp.id)!;
        const st = stateOf(o, answer);
        const fill = st === 'correct' ? 'rgba(29,111,66,.4)' : st === 'wrong' ? 'rgba(185,28,28,.4)' : st === 'reveal' ? 'rgba(29,111,66,.22)' : 'rgba(255,253,248,.8)';
        const stroke = st === 'correct' || st === 'reveal' ? '#1D6F42' : st === 'wrong' ? '#B91C1C' : C.navy;
        return (
          <g
            key={sp.id}
            role="button"
            tabIndex={0}
            aria-label={sp.label}
            aria-disabled={!!answer}
            onClick={() => onPick(sp.id)}
            onKeyDown={(e) => key(e, sp.id)}
            style={{ cursor: answer ? 'default' : 'pointer' }}
          >
            <ellipse cx={sp.cx} cy={sp.cy} rx={sp.rx} ry={sp.ry} fill={fill} stroke={stroke} strokeWidth={2} strokeDasharray={st === 'idle' ? '6 4' : '0'} />
            <text x={sp.cx} y={sp.cy + 4} textAnchor="middle" fontSize={sp.id === 'q3a' ? 10.5 : 11.5} fontWeight={800} fill={C.navy} fontFamily="Manrope, sans-serif">
              {sp.id === 'q3a' ? (
                <>
                  <tspan x={sp.cx} dy={-4}>Эздийн</tspan>
                  <tspan x={sp.cx} dy={13}>урьсан суудал</tspan>
                </>
              ) : (
                sp.label
              )}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
