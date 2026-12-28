/**
 * A living room as a line drawing, the same idea as the shop's hero: cotton
 * line on indigo (tone "dark") or ink on cotton (tone "light"), with the
 * sofa's width measured underneath. The lines draw themselves once, in CSS.
 */
function rr(x: number, y: number, w: number, h: number, r: number) {
  return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
}

const LINES = [
  "M20 400H796",
  "M20 392H796",
  rr(96, 64, 168, 300, 3),
  "M152 64V364M208 64V364M96 214H264",
  "M84 372H276",
  rr(336, 118, 112, 142, 2),
  rr(350, 132, 84, 114, 1),
  "M350 190H434M392 132V246",
  rr(318, 272, 104, 70, 22),
  rr(424, 272, 104, 70, 22),
  rr(530, 272, 104, 70, 22),
  rr(306, 330, 340, 52, 16),
  rr(286, 300, 40, 84, 18),
  rr(626, 300, 40, 84, 18),
  "M300 384H652V392",
  "M352 300l58-6 4 40-58 6z",
  "M712 398V182C712 116 660 92 604 106",
  "M574 138a30 26 0 0 1 60 0z",
  "M690 398h44",
  "M744 400l5-58h36l5 58",
  "M756 342C750 300 753 262 763 228c5 40 5 76 1 114",
  "M770 342C769 292 775 246 787 210c3 50 0 94-7 132",
  "M781 342c2-34 8-58 20-78-2 34-7 58-14 78",
];
const DIMENSIONS = ["M286 430H666", "M286 422V438M666 422V438", "M70 64V364", "M62 64H78M62 364H78"];

export function RoomDrawing({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const ink = tone === "light" ? "#14161c" : "#eeeae0";
  const teak = "#7a4a26";
  return (
    <svg viewBox="0 0 800 480" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {/* window panes and the sofa, filled flat */}
      <g fill={ink} fillOpacity={0.08}>
        <rect x={98} y={66} width={52} height={146} />
        <rect x={210} y={66} width={52} height={146} />
      </g>
      <path d="M306 330h340v52H306z" fill={teak} />
      <g stroke={ink} strokeWidth={1.6} strokeOpacity={0.9}>
        {LINES.map((d, i) => (
          <path key={i} d={d} pathLength={1} className="draw-line" style={{ animationDelay: `${i * 0.04}s` }} />
        ))}
      </g>
      <g stroke={ink} strokeOpacity={0.6} strokeWidth={1.2}>
        {DIMENSIONS.map((d) => (
          <path key={d} d={d} pathLength={1} className="draw-line" style={{ animationDelay: "0.9s" }} />
        ))}
      </g>
      <g fill={ink} fillOpacity={0.8} fontFamily="var(--font-body), sans-serif" fontSize="14" fontWeight="600">
        <text x="476" y="458" textAnchor="middle">220 cm wide</text>
        <text x="54" y="214" textAnchor="middle" transform="rotate(-90 54 214)">240 cm high</text>
      </g>
    </svg>
  );
}
