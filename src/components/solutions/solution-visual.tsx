import Image from "next/image";
import { cn } from "cn";

import type { Solution, SolutionVisualKind } from "@/types/content";

/*
 * Original, abstract interface diagrams for solution showcases. They contain no
 * text or figures, so they can't be mistaken for screenshots of delivered work.
 */

const paper = "var(--tg-paper)";
const sage = "var(--tg-sage)";
const sageSoft = "var(--tg-sage-soft)";
const clay = "var(--tg-clay)";
const forest = "var(--tg-forest)";

const Bar = ({ x, y, w, h = 8, fill = forest, o = 0.25 }: { x: number; y: number; w: number; h?: number; fill?: string; o?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} opacity={o} />
);

const Panel = ({ x, y, w, h, fill = paper, o = 1 }: { x: number; y: number; w: number; h: number; fill?: string; o?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} opacity={o} />
);

const wire = { fill: "none", stroke: sage, strokeWidth: 2, strokeDasharray: "5 7" } as const;

const drawings: Record<SolutionVisualKind, React.ReactNode> = {
  care: (
    <>
      <Panel x={70} y={62} w={330} h={296} />
      <Bar x={96} y={90} w={120} h={12} o={0.8} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(0 ${i * 56})`}>
          <rect x={96} y={126} width={278} height={42} rx={8} fill={i === 1 ? sageSoft : "transparent"} stroke={forest} strokeOpacity={0.14} />
          <circle cx={120} cy={147} r={11} fill={i === 1 ? clay : sage} />
          <Bar x={142} y={137} w={92 + (i % 2) * 28} o={0.55} />
          <Bar x={142} y={152} w={60} h={6} />
          <rect x={312} y={140} width={46} height={14} rx={7} fill={i === 1 ? forest : sageSoft} />
        </g>
      ))}
      <Panel x={372} y={176} w={198} h={132} fill={forest} />
      <path d="M392 246h34l12-30 18 58 16-44 10 16h68" fill="none" stroke={paper} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
      <Bar x={392} y={196} w={78} fill={paper} o={0.6} />
    </>
  ),
  booking: (
    <>
      <Panel x={72} y={58} w={496} h={304} />
      <Bar x={98} y={84} w={130} h={12} o={0.8} />
      <circle cx={514} cy={90} r={9} fill={sageSoft} />
      <circle cx={540} cy={90} r={9} fill={sageSoft} />
      {Array.from({ length: 28 }, (_, i) => {
        const tone = [3, 11, 12, 24].includes(i) ? forest : [8, 19].includes(i) ? clay : [5, 16, 17, 22].includes(i) ? sage : sageSoft;
        return <rect key={i} x={98 + (i % 7) * 65} y={120 + Math.floor(i / 7) * 56} width={55} height={46} rx={7} fill={tone} opacity={tone === sageSoft ? 0.7 : 1} />;
      })}
    </>
  ),
  assistant: (
    <>
      <Panel x={158} y={48} w={324} h={324} />
      <circle cx={190} cy={80} r={14} fill={forest} />
      <Bar x={214} y={75} w={96} h={10} o={0.7} />
      <rect x={266} y={116} width={190} height={54} rx={16} fill={forest} />
      <Bar x={286} y={132} w={140} fill={paper} o={0.85} />
      <Bar x={286} y={148} w={96} fill={paper} o={0.55} />
      <rect x={182} y={188} width={236} height={104} rx={16} fill={sageSoft} />
      <Bar x={202} y={206} w={186} o={0.55} />
      <Bar x={202} y={224} w={196} o={0.35} />
      <Bar x={202} y={242} w={142} o={0.35} />
      <rect x={202} y={262} width={58} height={16} rx={8} fill={clay} />
      <rect x={268} y={262} width={58} height={16} rx={8} fill={sage} />
      <rect x={182} y={318} width={276} height={34} rx={17} fill="none" stroke={forest} strokeOpacity={0.3} />
      <circle cx={439} cy={335} r={11} fill={clay} />
      <path d="M72 140c40 0 46 68 110 68M72 292c40 0 50-40 110-40" {...wire} />
      <Panel x={44} y={114} w={46} h={58} fill={sage} />
      <Panel x={44} y={266} w={46} h={58} fill={sage} />
    </>
  ),
  realtime: (
    <>
      <path d="M150 112 320 210 500 96M320 210 150 316M320 210 496 312M150 112v204" {...wire} />
      {[
        [150, 112],
        [500, 96],
        [150, 316],
        [496, 312],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={38} fill={paper} />
          <circle cx={x} cy={y - 8} r={10} fill={i % 2 ? sage : forest} />
          <path d={`M${x - 18} ${y + 20}a18 14 0 0 1 36 0Z`} fill={i % 2 ? sage : forest} />
          <circle cx={x + 27} cy={y - 27} r={8} fill={clay} />
        </g>
      ))}
      <Panel x={246} y={152} w={148} h={116} />
      <rect x={264} y={170} width={86} height={22} rx={11} fill={sageSoft} />
      <rect x={288} y={199} width={88} height={22} rx={11} fill={forest} />
      <rect x={264} y={228} width={62} height={22} rx={11} fill={sageSoft} />
    </>
  ),
  billing: (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${72 + i * 172} ${i === 1 ? 52 : 70})`}>
          <rect width={152} height={160} rx={12} fill={i === 1 ? forest : paper} />
          <Bar x={20} y={24} w={64} fill={i === 1 ? paper : forest} o={0.6} />
          <Bar x={20} y={46} w={96} h={18} fill={i === 1 ? paper : forest} o={0.9} />
          <Bar x={20} y={84} w={110} h={6} fill={i === 1 ? paper : forest} o={0.35} />
          <Bar x={20} y={100} w={88} h={6} fill={i === 1 ? paper : forest} o={0.35} />
          <rect x={20} y={122} width={112} height={22} rx={11} fill={i === 1 ? clay : sageSoft} />
        </g>
      ))}
      <Panel x={72} y={252} w={496} h={116} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${i * 30})`}>
          <circle cx={100} cy={278} r={7} fill={i === 1 ? clay : sage} />
          <Bar x={120} y={274} w={150} o={0.45} />
          <Bar x={330} y={274} w={70} o={0.25} />
          <Bar x={476} y={274} w={66} o={0.65} />
        </g>
      ))}
    </>
  ),
  automation: (
    <>
      <path d="M170 210h70M370 190c50 0 30-92 90-92M370 230c50 0 30 92 90 92" {...wire} />
      <Panel x={64} y={146} w={106} h={128} />
      <Bar x={84} y={170} w={66} o={0.7} />
      {[190, 206, 222, 238].map((y) => (
        <Bar key={y} x={84} y={y} w={y % 4 === 2 ? 46 : 66} h={6} />
      ))}
      <circle cx={305} cy={210} r={68} fill={forest} />
      <circle cx={305} cy={210} r={84} fill="none" stroke={sage} strokeOpacity={0.5} />
      <path d="m305 176 9 25 25 9-25 9-9 25-9-25-25-9 25-9Z" fill={paper} />
      <Panel x={458} y={60} w={118} h={76} />
      <circle cx={486} cy={98} r={13} fill={sage} />
      <Bar x={508} y={86} w={48} o={0.6} />
      <Bar x={508} y={104} w={36} h={6} />
      <Panel x={458} y={284} w={118} h={76} />
      <circle cx={486} cy={322} r={13} fill={clay} />
      <Bar x={508} y={310} w={48} o={0.6} />
      <Bar x={508} y={328} w={36} h={6} />
    </>
  ),
  pipeline: (
    <>
      <path d="M96 128h448" fill="none" stroke={sage} strokeWidth={3} />
      {[96, 208, 320, 432, 544].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={128} r={24} fill={i < 3 ? paper : forest} stroke={sage} strokeWidth={3} />
          {i < 3 ? (
            <path d={`m${x - 9} 128 6 7 12-14`} fill="none" stroke={forest} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <circle cx={x} cy={128} r={7} fill={i === 3 ? clay : sage} />
          )}
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${72 + i * 172} 196)`}>
          <rect width={152} height={164} rx={12} fill={paper} />
          <Bar x={18} y={20} w={72} o={0.7} />
          {[0, 1, 2].map((row) => (
            <g key={row} transform={`translate(0 ${row * 36})`}>
              <rect x={18} y={44} width={116} height={28} rx={6} fill={sageSoft} />
              <circle cx={34} cy={58} r={5} fill={i === 2 && row === 1 ? clay : forest} />
              <Bar x={48} y={55} w={62} h={6} />
            </g>
          ))}
        </g>
      ))}
    </>
  ),
};

export function SolutionVisual({ solution, className, sizes, preload }: { solution: Solution; className?: string; sizes: string; preload?: boolean }) {
  const { visual } = solution;

  return (
    <div className={cn("relative aspect-[8/5] overflow-hidden bg-forest-deep text-white", className)}>
      {visual.type === "image" ? (
        <Image src={visual.image.src} alt={visual.image.alt} fill sizes={sizes} preload={preload} className="object-cover object-top" />
      ) : (
        <>
          <div aria-hidden className="bg-grid absolute inset-0" />
          <div aria-hidden className="absolute -top-1/3 -right-1/4 size-3/4 rounded-full bg-sage/25 blur-3xl" />
          <svg viewBox="0 0 640 420" aria-hidden className="relative size-full">
            {drawings[visual.kind]}
          </svg>
        </>
      )}
    </div>
  );
}
