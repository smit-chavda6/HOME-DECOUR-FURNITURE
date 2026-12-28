"use client";

import { useCallback, useRef, useState } from "react";

/*
 * The home page's one memorable moment: a room drawn in cotton line on
 * indigo, with a teak sofa you can slide along the wall. The gaps to each
 * wall update in centimetres as it moves, the way you would check a piece
 * against your own room before buying it.
 *
 * Drawing units: the wall is 360 cm wide and spans x = 60..760 in the
 * viewBox, so 1 cm = 700 / 360 units.
 */
const WALL_CM = 360;
const SOFA_CM = 220;
const MAX_GAP = WALL_CM - SOFA_CM; // 140 cm of room to play with
const X0 = 60;
const X1 = 760;
const PER_CM = (X1 - X0) / WALL_CM;
const SOFA_W = SOFA_CM * PER_CM;
const FLOOR = 470;
const STEP = 5; // arrow keys move the sofa 5 cm at a time

const clamp = (v: number) => Math.min(MAX_GAP, Math.max(0, v));

export function HeroRoom() {
  const [gap, setGap] = useState(70); // cm from the left wall
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{ startX: number; startGap: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  /** Pointer x in drawing units. */
  const toUnits = useCallback((clientX: number) => {
    const el = svg.current;
    if (!el) return 0;
    const box = el.getBoundingClientRect();
    // preserveAspectRatio="xMidYMid meet": the whole drawing fits inside the box.
    const scale = Math.min(box.width / 820, box.height / 640);
    return clientX / scale;
  }, []);

  function onPointerDown(e: React.PointerEvent<SVGGElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { startX: toUnits(e.clientX), startGap: gap };
    setDragging(true);
  }
  function onPointerMove(e: React.PointerEvent<SVGGElement>) {
    if (!drag.current) return;
    const moved = (toUnits(e.clientX) - drag.current.startX) / PER_CM;
    setGap(clamp(Math.round(drag.current.startGap + moved)));
  }
  function onPointerUp() {
    drag.current = null;
    setDragging(false);
  }
  function onKeyDown(e: React.KeyboardEvent<SVGGElement>) {
    const next =
      e.key === "ArrowLeft" ? gap - STEP
      : e.key === "ArrowRight" ? gap + STEP
      : e.key === "Home" ? 0
      : e.key === "End" ? MAX_GAP
      : null;
    if (next === null) return;
    e.preventDefault();
    setGap(clamp(next));
  }

  const left = gap;
  const right = MAX_GAP - gap;
  const sx = X0 + gap * PER_CM; // sofa's left edge in drawing units
  const centred = Math.abs(left - right) <= 4;

  return (
    <div className="relative aspect-[41/34] overflow-hidden bg-indigo text-on-indigo lg:aspect-auto lg:h-full">
      <svg
        ref={svg}
        viewBox="0 0 820 640"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 size-full select-none"
        role="group"
        aria-label={`Line drawing of a living room wall, ${WALL_CM} cm wide, with a ${SOFA_CM} cm teak sofa against it`}
      >
        {/* the room, in cotton line */}
        <g stroke="currentColor" strokeWidth={1.6} fill="none" strokeOpacity={0.85} aria-hidden>
          <path d={`M0 ${FLOOR}H820`} />
          <path d={`M0 ${FLOOR - 8}H820`} strokeOpacity={0.3} />
          <path d={`M${X0} 40V${FLOOR}M${X1} 40V${FLOOR}`} strokeOpacity={0.45} />
          {/* window */}
          <rect x={400} y={90} width={180} height={210} />
          <path d="M490 90v210M400 195h180" />
          {/* framed print */}
          <rect x={150} y={120} width={130} height={150} />
          <rect x={163} y={133} width={104} height={124} strokeOpacity={0.4} />
          <path d="M175 230c20-40 40-60 80-70" strokeOpacity={0.5} />
          {/* floor lamp in the corner */}
          <path d={`M${X1 - 30} ${FLOOR}V250c0-40-20-62-56-62`} />
          <path d={`M${X1 - 116} 206a30 22 0 0 1 60 0z`} />
          <path d={`M${X1 - 48} ${FLOOR}h36`} />
        </g>
        <g fill="currentColor" fillOpacity={0.07} aria-hidden>
          <rect x={402} y={92} width={86} height={101} />
          <rect x={492} y={92} width={86} height={101} />
        </g>

        {/* the sofa: drag it, or focus it and use the arrow keys */}
        <g
          role="slider"
          tabIndex={0}
          aria-label="Sofa position along the wall"
          aria-valuemin={0}
          aria-valuemax={MAX_GAP}
          aria-valuenow={left}
          aria-valuetext={`${left} cm from the left wall, ${right} cm from the right`}
          transform={`translate(${sx} 0)`}
          className={`cursor-grab outline-none focus-visible:[&_.sofa-focus]:opacity-100 ${dragging ? "cursor-grabbing" : ""}`}
          style={{ touchAction: "none" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
        >
          <rect className="sofa-focus opacity-0" x={-10} y={300} width={SOFA_W + 20} height={186} rx={10} fill="none" stroke="currentColor" strokeWidth={2} strokeDasharray="6 6" />
          <rect x={18} y={386} width={SOFA_W - 36} height={74} rx={14} fill="#7a4a26" />
          <rect x={30} y={322} width={SOFA_W - 60} height={80} rx={20} fill="#8b5a33" />
          <rect x={0} y={352} width={46} height={108} rx={16} fill="#6a3e1f" />
          <rect x={SOFA_W - 46} y={352} width={46} height={108} rx={16} fill="#6a3e1f" />
          {/* an indigo-striped cotton cushion */}
          <rect x={62} y={338} width={84} height={58} rx={12} fill="#eeeae0" />
          <path d="M74 350h60M74 362h60M74 374h60M74 386h60" stroke="#1e2b5c" strokeWidth={2} />
          <path d={`M30 460v10M${SOFA_W - 30} 460v10`} stroke="#3b2410" strokeWidth={5} />
        </g>

        {/* measurements */}
        <g stroke="currentColor" strokeWidth={1.3} aria-hidden>
          <path d={`M${sx} 512H${sx + SOFA_W}M${sx} 502v20M${sx + SOFA_W} 502v20`} />
          {left > 0 && <path d={`M${X0} 560H${sx}M${X0} 552v16M${sx} 552v16`} strokeOpacity={0.6} strokeDasharray="4 4" />}
          {right > 0 && <path d={`M${sx + SOFA_W} 560H${X1}M${sx + SOFA_W} 552v16M${X1} 552v16`} strokeOpacity={0.6} strokeDasharray="4 4" />}
        </g>
        <g fontFamily="var(--font-body), sans-serif" fontWeight={600} aria-hidden>
          <rect x={sx + SOFA_W / 2 - 46} y={498} width={92} height={28} rx={14} fill="currentColor" />
          <text x={sx + SOFA_W / 2} y={517} textAnchor="middle" fontSize={14} fill="var(--indigo)">
            {SOFA_CM} cm
          </text>
          {left >= 18 && (
            <text x={(X0 + sx) / 2} y={584} textAnchor="middle" fontSize={13} fill="currentColor" fillOpacity={0.8}>
              {left} cm
            </text>
          )}
          {right >= 18 && (
            <text x={(sx + SOFA_W + X1) / 2} y={584} textAnchor="middle" fontSize={13} fill="currentColor" fillOpacity={0.8}>
              {right} cm
            </text>
          )}
        </g>
      </svg>

      <p className="absolute inset-x-0 bottom-5 px-6 text-center text-sm text-on-indigo/80" aria-live="polite">
        {centred
          ? "Centred on the wall, with room on both sides."
          : left === 0 || right === 0
            ? "Pushed into the corner. Leave a little room for the lamp."
            : "Drag the sofa along the wall. It fits a 360 cm wall."}
      </p>
    </div>
  );
}
