"use client";

import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "motion/react";
import { markIntroDone } from "@/hooks/use-intro-done";
import { INTRO_SEEN_KEY as SEEN_KEY } from "@/lib/inline-scripts";
import { MARK } from "./logo-mark";

const OUT = [0.16, 1, 0.3, 1] as const;
const DRAW = [0.65, 0, 0.35, 1] as const;
const CHAIR_CM = 90;

/** The logo's 48-unit grid, scaled up and stood on the floor line (y = 176). */
const SCALE = 3.9;
const CHAIR = `translate(95.4 ${176 - 43 * SCALE}) scale(${SCALE})`;

/** The tape stands beside the chair, from the floor to the top of its back. */
const TAPE_X = 302;
const TAPE_FLOOR = 176;
const TAPE_TOP = 176 - 38 * SCALE;

/**
 * Brand intro, in the "Made in Ahmedabad" style: on undyed cotton, the logo
 * (an h that is also a chair) is drawn in ink line and fills with indigo and
 * teak, then a tape runs up beside it while the height counts to 90 cm, the
 * same check the shop lets you make. "Home Decor" appears under it and the
 * screen lifts away.
 *
 * About 2.6 seconds, once per browser session, skipped with a click. The
 * server renders it visible so the page never flashes underneath; the head
 * script hides it for returning visitors and reduced motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const stopIntro = useRef<() => void>(() => {});
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-done")) {
      const id = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(id);
    }
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Storage blocked: the head script skips the intro in that case.
    }

    const el = root.current!;
    const q = (sel: string) => el.querySelectorAll<HTMLElement | SVGElement>(sel);
    const one = (sel: string) => el.querySelector<HTMLElement>(sel)!;
    const controls: { stop: () => void }[] = [];
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(() => el.isConnected && fn(), ms));
    const run = (...args: unknown[]) => {
      // animate() has many overloads; this keeps every call stoppable on unmount.
      const c = (animate as (...a: unknown[]) => { stop: () => void })(...args);
      controls.push(c);
      return c;
    };

    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const stopAll = () => {
      controls.forEach((c) => c.stop());
      timers.forEach(clearTimeout);
      html.style.overflow = prevOverflow;
    };
    stopIntro.current = stopAll;

    // 1. The chair draws itself, then fills with indigo and teak.
    run(q("[data-line]"), { strokeDashoffset: [1, 0] }, { duration: 0.8, delay: stagger(0.06), ease: DRAW });
    run(q("[data-fill]"), { opacity: [0, 1] }, { duration: 0.5, delay: stagger(0.05, { startDelay: 0.75 }) });

    // 2. The tape runs up beside it and the height counts to 90 cm.
    const tape = one("[data-tape]");
    const count = one("[data-count]");
    const ticks = q("[data-tick]");
    run(ticks[0], { opacity: [0, 1] }, { duration: 0.2, delay: 0.95 });
    run(one("[data-chip]"), { opacity: [0, 1] }, { duration: 0.25, delay: 1.05 });
    run(0, 1, {
      duration: 0.9,
      delay: 1.05,
      ease: DRAW,
      onUpdate: (t: number) => {
        tape.setAttribute("y2", String(TAPE_FLOOR + (TAPE_TOP - TAPE_FLOOR) * t));
        count.textContent = `${Math.round(CHAIR_CM * t)} cm`;
      },
    });
    run(ticks[1], { opacity: [0, 1] }, { duration: 0.2, delay: 1.9 });

    // 3. The name.
    run(q("[data-letter]"), { y: ["110%", "0%"] }, { duration: 0.8, delay: stagger(0.035, { startDelay: 1.55 }), ease: OUT });
    run(one("[data-sub]"), { opacity: [0, 1] }, { duration: 0.6, delay: 1.95 });

    // 4. Lift away; page entrances start together.
    at(2600, () => {
      markIntroDone();
      run(one("[data-stage]"), { y: -40, opacity: 0 }, { duration: 0.6, ease: DRAW });
      run(el, { clipPath: ["inset(0% 0% 0% 0%)", "inset(0% 0% 100% 0%)"] }, { duration: 0.8, delay: 0.05, ease: DRAW });
    });
    at(3500, () => {
      stopAll();
      setVisible(false);
    });

    return stopAll;
  }, []);

  if (!visible) return null;

  const dash = { strokeDasharray: 1, strokeDashoffset: 1 } as const;
  const hidden = { opacity: 0 } as const;

  return (
    <>
      <style>{`.intro-done [data-preloader]{display:none}`}</style>
      <div
        ref={root}
        data-preloader
        aria-hidden
        className="fixed inset-0 z-[80] overflow-hidden bg-bg text-ink"
        onClick={() => {
          stopIntro.current();
          setVisible(false);
          markIntroDone();
        }}
      >
        <div data-stage className="flex h-full flex-col items-center justify-center px-6">
          <svg viewBox="0 0 480 190" className="w-full max-w-[30rem] overflow-visible" fill="none" strokeLinejoin="round">
            <path data-line d="M80 176H400" pathLength={1} stroke="currentColor" strokeWidth={2} style={dash} />
            <g transform={CHAIR}>
              <path data-fill d={MARK.frame} fill="var(--accent)" style={hidden} />
              <path data-fill d={MARK.cushion} fill="var(--teak)" style={hidden} />
              <g stroke="currentColor" strokeWidth={2 / SCALE}>
                <path data-line d={MARK.frame} pathLength={1} style={dash} />
                <path data-line d={MARK.cushion} pathLength={1} style={dash} />
              </g>
            </g>

            {/* the tape */}
            <g stroke="var(--accent)" strokeWidth={1.6}>
              <path data-tick d={`M${TAPE_X - 10} ${TAPE_FLOOR}h20`} style={hidden} />
              <line data-tape x1={TAPE_X} y1={TAPE_FLOOR} x2={TAPE_X} y2={TAPE_FLOOR} />
              <path data-tick d={`M${TAPE_X - 10} ${TAPE_TOP}h20`} style={hidden} />
            </g>
            <g data-chip style={hidden}>
              <rect x={258} y={88} width={88} height={28} rx={14} fill="var(--accent)" />
              <text
                data-count
                x={302}
                y={107}
                textAnchor="middle"
                fill="var(--accent-ink)"
                fontFamily="var(--font-body), sans-serif"
                fontSize={14}
                fontWeight={600}
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                0 cm
              </text>
            </g>
          </svg>

          <p className="mt-10 font-display text-[clamp(2.4rem,7vw,3.75rem)] leading-none tracking-[-0.01em]">
            {"Home Decor".split("").map((ch, i) => (
              <span key={i} className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                <span data-letter className="inline-block" style={{ transform: "translateY(110%)" }}>
                  {ch === " " ? "\u00a0" : ch}
                </span>
              </span>
            ))}
          </p>
          <p data-sub className="mt-4 text-[0.9375rem] font-medium text-muted" style={hidden}>
            Furniture from our Ahmedabad workshop
          </p>
        </div>
      </div>
    </>
  );
}
