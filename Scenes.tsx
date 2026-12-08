import type { SceneKey } from '../data/types';
import { Bowl, C, Cloud, Ger, Hills, Horse, Lattice, Ornament, Person, Sky } from './parts';

const VB = '0 0 400 250';

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg viewBox={VB} role="img" aria-label={label} className="block h-auto w-full" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  );
}

function Countryside() {
  return (
    <Frame label="Зуны тал нутагт цагаан гэр, өвөө болон та морьтой ойртож байна">
      <Sky><Cloud x={70} y={45} /><Cloud x={210} y={30} s={0.8} /></Sky>
      <Hills y={145} />
      <Ger cx={250} ground={178} s={1} />
      <Horse x={95} y={205} s={1.1} />
      <Person x={135} y={206} s={0.85} hat />
      <Horse x={60} y={225} s={0.8} />
    </Frame>
  );
}

function Entrance() {
  return (
    <Frame label="Гэрийн улаан модон хаалга ба босго">
      <rect width={400} height={250} fill="#EFE7D3" />
      <rect x={0} y={190} width={400} height={60} fill="#B9C5A0" />
      <Ger cx={200} ground={215} s={2.3} />
      <path d="M150 215 h100" stroke={C.wood} strokeWidth={3} />
      <path d="M176 224 q24 10 48 0" fill="none" stroke={C.ochre} strokeWidth={2} strokeDasharray="4 4" />
    </Frame>
  );
}

function Interior() {
  return (
    <Frame label="Гэрийн дотор: багана, голомт, хоймор">
      <rect width={400} height={250} fill="#EADFC6" />
      <Lattice x={0} y={0} w={400} h={120} />
      <path d="M0 0 L200 -10 L400 0 L400 14 L0 14 Z" fill={C.terra} opacity={0.15} />
      {/* khoimor: chest + shrine */}
      <rect x={150} y={62} width={100} height={52} fill={C.terra} stroke={C.navy} strokeWidth={1.5} />
      <Ornament x={154} y={70} w={92} />
      <rect x={176} y={36} width={48} height={26} fill={C.ochre} stroke={C.navy} strokeWidth={1.2} />
      <path d="M200 40 v18 M192 49 h16" stroke={C.navy} strokeWidth={1.5} />
      <text x={200} y={31} textAnchor="middle" fontSize={9} fontWeight={700} fill={C.navy}>ХОЙМОР</text>
      {/* side furniture */}
      <rect x={20} y={70} width={70} height={44} fill={C.wood} stroke={C.navy} strokeWidth={1.2} />
      <rect x={310} y={70} width={70} height={44} fill={C.wood} stroke={C.navy} strokeWidth={1.2} />
      {/* floor */}
      <path d="M0 120 H400 V250 H0 Z" fill="#E6D5B1" />
      <ellipse cx={200} cy={185} rx={150} ry={46} fill="#D9C79F" opacity={0.65} />
      {/* pillars */}
      <rect x={118} y={20} width={14} height={160} fill={C.terra} stroke={C.navy} strokeWidth={1.2} />
      <rect x={268} y={20} width={14} height={160} fill={C.terra} stroke={C.navy} strokeWidth={1.2} />
      <Ornament x={116} y={60} w={18} />
      <Ornament x={266} y={60} w={18} />
      {/* stove */}
      <rect x={176} y={160} width={48} height={32} rx={4} fill="#3B4656" stroke={C.navy} strokeWidth={1.5} />
      <path d="M200 160 V20" stroke="#59657A" strokeWidth={6} />
      <circle cx={200} cy={174} r={6} fill={C.ochre} />
      <text x={200} y={208} textAnchor="middle" fontSize={9} fontWeight={700} fill={C.navy}>ГОЛОМТ</text>
      <path d="M180 224 q20 8 40 0" fill="none" stroke={C.wood} strokeWidth={2} />
    </Frame>
  );
}

function Tea() {
  return (
    <Frame label="Халуун сүүтэй цай аяганд">
      <rect width={400} height={250} fill="#EFE3C8" />
      <Lattice x={0} y={0} w={400} h={110} />
      <rect x={0} y={170} width={400} height={80} fill={C.wood} />
      <rect x={0} y={170} width={400} height={6} fill="#6E452B" />
      <g className="anim-steam"><path d="M185 112 q-8 -14 0 -26 t0 -24" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} /></g>
      <g className="anim-steam" style={{ animationDelay: '.8s' }}><path d="M210 112 q-8 -14 0 -26 t0 -24" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} /></g>
      <Bowl x={200} y={176} s={1.9} fill="#D9B58A" />
      <g>
        <path d="M300 170 q-6 -50 28 -50 q34 0 28 50 Z" fill="#C9CCD2" stroke={C.navy} strokeWidth={1.5} />
        <path d="M356 142 q22 4 16 28" fill="none" stroke={C.navy} strokeWidth={4} />
        <rect x={316} y={112} width={24} height={8} rx={3} fill={C.navy} />
      </g>
      <Person x={70} y={210} s={1.1} color={C.terra} sash={C.ochre} />
    </Frame>
  );
}

function Boot({ x, y, rot = 0, color = C.navy }: { x: number; y: number; rot?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M-18 -64 L12 -64 L14 -22 Q30 -16 40 -26 Q46 -36 44 -34 Q48 -22 40 -8 L-18 -8 Z" fill={color} stroke={C.navy} strokeWidth={1.5} />
      <path d="M-18 -64 L12 -64" stroke={C.ochre} strokeWidth={4} />
      <path d="M-14 -44 q12 6 24 0 M-14 -34 q12 6 24 0" fill="none" stroke={C.ochre} strokeWidth={1.6} />
      <rect x={-18} y={-10} width={14} height={8} fill="#2A1A10" />
    </g>
  );
}

function Boots() {
  return (
    <Frame label="Монгол гутал, нэг гутал нөгөөгийнхөө өсгий дээр гишгэсэн">
      <rect width={400} height={250} fill="#EFE3C8" />
      <rect x={0} y={170} width={400} height={80} fill="#D9C79F" />
      <ellipse cx={200} cy={215} rx={170} ry={26} fill="#C9B484" opacity={0.5} />
      <Boot x={130} y={206} color="#7A2F22" />
      <Boot x={178} y={196} rot={-4} color="#7A2F22" />
      {/* the stepping boot */}
      <g transform="translate(250 150) rotate(-14)"><Boot x={0} y={0} color={C.navy} /></g>
      <path d="M232 168 l-6 -10 m14 4 l0 -12 m10 12 l8 -8" stroke={C.terra} strokeWidth={3} strokeLinecap="round" />
      <text x={200} y={60} textAnchor="middle" fontSize={34} fontWeight={800} fill={C.terra} fontFamily="Montserrat, sans-serif">Өө!</text>
    </Frame>
  );
}

function Salt() {
  return (
    <Frame label="Намхан модон ширээн дээр давсны сав">
      <rect width={400} height={250} fill="#EFE3C8" />
      <Lattice x={0} y={0} w={400} h={100} />
      <rect x={0} y={170} width={400} height={80} fill="#D9C79F" />
      <rect x={60} y={150} width={280} height={18} rx={3} fill={C.terra} stroke={C.navy} strokeWidth={1.5} />
      <Ornament x={70} y={154} w={260} />
      <rect x={78} y={168} width={10} height={44} fill={C.wood} />
      <rect x={312} y={168} width={10} height={44} fill={C.wood} />
      <g transform="translate(200 150)">
        <path d="M-30 0 Q-30 -26 0 -26 Q30 -26 30 0 Z" fill={C.white} stroke={C.navy} strokeWidth={1.5} />
        <path d="M-24 -26 Q0 -50 24 -26 Q0 -34 -24 -26" fill="#fff" stroke={C.line} strokeWidth={1} />
        <path d="M-18 -10 h36" stroke={C.ochre} strokeWidth={2} />
      </g>
      <Bowl x={110} y={152} s={0.9} fill="#D9B58A" />
      <Person x={340} y={238} s={0.95} color={C.terra} />
    </Frame>
  );
}

function Meat() {
  return (
    <Frame label="Махны таваг ба хутга">
      <rect width={400} height={250} fill="#EFE3C8" />
      <rect x={0} y={150} width={400} height={100} fill={C.wood} />
      <ellipse cx={190} cy={170} rx={120} ry={34} fill={C.ochre} stroke={C.navy} strokeWidth={1.5} />
      <ellipse cx={190} cy={166} rx={104} ry={26} fill="#E6B655" />
      {[[140, 160], [180, 152], [222, 160], [165, 176], [205, 176]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={18} ry={11} fill="#9B3B27" stroke={C.navy} strokeWidth={1} />
          <circle cx={x + 8} cy={y - 2} r={4} fill={C.white} opacity={0.85} />
        </g>
      ))}
      <g transform="translate(330 206) rotate(-12)">
        <rect x={-36} y={-4} width={30} height={9} rx={4} fill={C.wood} stroke={C.navy} strokeWidth={1} />
        <path d="M-6 -3 L48 -1 Q50 3 48 5 L-6 5 Z" fill="#D6DBE3" stroke={C.navy} strokeWidth={1} />
      </g>
    </Frame>
  );
}

function Milk() {
  return (
    <Frame label="Шалан дээр бага зэрэг асгарсан сүү">
      <rect width={400} height={250} fill="#EFE3C8" />
      <rect x={0} y={120} width={400} height={130} fill="#D9C79F" />
      <ellipse cx={200} cy={190} rx={150} ry={40} fill="#C9B484" opacity={0.5} />
      <path d="M170 196 Q160 178 190 176 Q222 168 236 188 Q252 204 224 214 Q196 222 176 214 Z" fill="#FFFDF8" stroke="#E7DFC9" strokeWidth={2} />
      {[[150, 214], [262, 200], [214, 232]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={5} ry={3.4} fill="#FFFDF8" stroke="#E7DFC9" />
      ))}
      <g transform="translate(120 150) rotate(-38)"><Bowl x={0} y={0} s={1.2} fill="#FFFDF8" /></g>
      <circle cx={320} cy={70} r={28} fill={C.ochre} opacity={0.2} />
    </Frame>
  );
}

function Child() {
  return (
    <Frame label="Гэрийн хүүхэд исгэрч байна">
      <rect width={400} height={250} fill="#EADFC6" />
      <Lattice x={0} y={0} w={400} h={140} />
      <rect x={0} y={140} width={400} height={110} fill="#E0CFA8" />
      <Person x={200} y={230} s={2.2} color={C.ochre} sash={C.terra} child mouth="o" />
      <g fill="none" stroke={C.terra} strokeWidth={2.5} strokeLinecap="round">
        <path d="M244 100 q10 -8 20 0 M254 80 q12 -10 24 0 M270 62 q14 -12 28 0" />
      </g>
      <text x={310} y={60} fontSize={22} fill={C.navy}>♪</text>
      <text x={96} y={90} fontSize={18} fill={C.navy}>♫</text>
    </Frame>
  );
}

function Farewell() {
  return (
    <Frame label="Гэрээс салах ёс гүйцэтгэж буй өвөө ба та">
      <Sky warm sunX={80} sunY={120}><Cloud x={260} y={40} /></Sky>
      <Hills y={150} />
      <Ger cx={290} ground={182} s={1.1} />
      <Person x={150} y={212} s={1} hat color={C.navy} />
      <Person x={195} y={218} s={0.95} color={C.terra} />
      <Horse x={60} y={236} s={0.9} />
      <path d="M130 176 q10 -10 20 0" stroke={C.terra} strokeWidth={2} fill="none" />
    </Frame>
  );
}

function BonusScene() {
  return (
    <Frame label="Монгол айлын гэр">
      <Sky><Cloud x={80} y={45} /></Sky>
      <Hills y={150} />
      <Ger cx={200} ground={190} s={1.2} />
    </Frame>
  );
}

const SCENES: Record<SceneKey, () => JSX.Element> = {
  countryside: Countryside,
  entrance: Entrance,
  interior: Interior,
  tea: Tea,
  boots: Boots,
  salt: Salt,
  meat: Meat,
  milk: Milk,
  child: Child,
  farewell: Farewell,
  bonus: BonusScene,
};

export function SceneArt({ scene }: { scene: SceneKey }) {
  const S = SCENES[scene];
  return <S />;
}
