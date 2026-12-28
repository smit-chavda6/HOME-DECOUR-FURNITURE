type Dimensions = { length: number; width: number; height: number; unit: string };

/** Convert to centimetres so the drawing can be compared with a person. */
function toCm(value: number, unit: string) {
  const u = unit.toLowerCase();
  if (u.startsWith("mm")) return value / 10;
  if (u.startsWith("m") && !u.startsWith("mm")) return value * 100;
  if (u.startsWith("in")) return value * 2.54;
  if (u.startsWith("ft")) return value * 30.48;
  return value;
}

/**
 * A front view of the piece drawn to scale beside a 170 cm person, with the
 * width and height measured in the store's teak and indigo. The depth is
 * given in words underneath.
 */
export function SizeDiagram({ name, dimensions }: { name: string; dimensions: Dimensions }) {
  const { length, width, height, unit } = dimensions;
  // "length" is the long side across the front; "width" is the depth.
  const w = toCm(length, unit);
  const h = toCm(height, unit);
  if (!(w > 0 && h > 0)) return null;

  const PERSON = 170;
  const tallest = Math.max(h, PERSON);
  const H = 200; // drawing height for the tallest thing
  const scale = H / tallest;
  const pw = w * scale;
  const ph = h * scale;
  const personH = PERSON * scale;
  const pad = 46;
  const gap = 46;
  const vbW = pad + personH * 0.3 + gap + pw + pad;
  const floor = 20 + H;
  const px = pad; // person's left edge
  const fx = pad + personH * 0.3 + gap; // piece's left edge

  return (
    <figure className="rounded border border-line bg-surface p-5">
      <svg
        viewBox={`0 0 ${vbW} ${floor + 52}`}
        className="h-auto w-full max-h-72"
        role="img"
        aria-label={`${name} drawn to scale beside a 170 cm person: ${length} by ${height} ${unit}`}
      >
        <path d={`M0 ${floor}H${vbW}`} stroke="var(--line)" strokeWidth={1.5} />
        {/* a 170 cm person, for scale */}
        <g fill="var(--concrete)" opacity={0.55}>
          <circle cx={px + personH * 0.15} cy={floor - personH + personH * 0.07} r={personH * 0.07} />
          <rect x={px + personH * 0.04} y={floor - personH + personH * 0.16} width={personH * 0.22} height={personH * 0.84} rx={personH * 0.06} />
        </g>
        {/* the piece */}
        <rect x={fx} y={floor - ph} width={pw} height={ph} rx={Math.min(6, ph / 6)} fill="var(--teak)" opacity={0.85} />
        {/* width */}
        <g stroke="var(--accent)" strokeWidth={1.3}>
          <path d={`M${fx} ${floor + 18}H${fx + pw}M${fx} ${floor + 11}v14M${fx + pw} ${floor + 11}v14`} />
          <path d={`M${fx + pw + 16} ${floor - ph}V${floor}M${fx + pw + 9} ${floor - ph}h14M${fx + pw + 9} ${floor}h14`} />
        </g>
        <g fill="var(--ink)" fontFamily="var(--font-body), sans-serif" fontSize={13} fontWeight={600}>
          <text x={fx + pw / 2} y={floor + 42} textAnchor="middle">{length} {unit} wide</text>
          <text x={fx + pw + 26} y={floor - ph / 2 + 4}>{height} {unit}</text>
          <text x={px + personH * 0.15} y={floor + 42} textAnchor="middle" fill="var(--muted)" fontWeight={500}>170 cm</text>
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-muted">
        {width} {unit} deep. Drawn to scale beside a 170 cm person.
      </figcaption>
    </figure>
  );
}
