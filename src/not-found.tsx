import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowLeft } from "lucide-react";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { useI18n } from "@/i18n";
import "./publication.css";

const GRID_COLUMNS = 25;
const PATTERN = [
  "o..1..o#...###..1.o#.oo2o",
  ".1..o.##..#...#.o.##.o..o",
  ".o.1.#.#..#.1.#..#.#..o..",
  "..1o#..#..#o..#.#..#.2o..",
  ".o..#####.#.o.#.#####.1o.",
  "..o.1..#.o#...#..1.#..o.2",
  ".o...1.#...###..o..#...o.",
];

const LEVEL_BY_CELL: Record<string, string | undefined> = {
  ".": undefined,
  "1": "1",
  "2": "2",
  "#": "3",
  o: "4",
};

const WAVE_RADIUS = 3.2;
const WAVE_EASE = 0.16;
const WAVE_SETTLE = 0.0015;
const WAVE_FRAME_MS = 1000 / 60;
const WAVE_MAX_DT = 50;

type GridRect = { left: number; top: number; width: number; height: number };

function applyWave(box: HTMLSpanElement, value: number) {
  if (value === 0) {
    box.style.removeProperty("--wave");
    box.style.removeProperty("translate");
    box.style.removeProperty("scale");
    return;
  }
  box.style.setProperty("--wave", value.toFixed(3));
  box.style.translate = `0 ${(-value * 4).toFixed(2)}px`;
  box.style.scale = (1 + value * 0.14).toFixed(3);
}

export default function NotFound() {
  const { t } = useI18n();
  const gridRef = useRef<HTMLDivElement>(null);
  const boxesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const wavesRef = useRef(new Float32Array(PATTERN.length * GRID_COLUMNS));
  const pointerRef = useRef({ active: false, x: 0, y: 0 });
  const rectRef = useRef<GridRect | null>(null);
  const fluidEnabledRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    document.title = "404 | Baseline";

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncCapability = () => {
      const enabled = finePointer.matches && !reducedMotion.matches;
      fluidEnabledRef.current = enabled;
      if (!enabled && pointerRef.current.active) {
        pointerRef.current.active = false;
        wake();
      }
    };

    syncCapability();
    finePointer.addEventListener("change", syncCapability);
    reducedMotion.addEventListener("change", syncCapability);
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, { passive: true });

    return () => {
      finePointer.removeEventListener("change", syncCapability);
      reducedMotion.removeEventListener("change", syncCapability);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastFrameRef.current = null;
    };
  }, []);

  function refreshRect() {
    const grid = gridRef.current;
    if (!grid) return;
    const rect = grid.getBoundingClientRect();
    rectRef.current = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  }

  function handleViewportChange() {
    refreshRect();
    if (pointerRef.current.active) {
      pointerRef.current.active = false;
      wake();
    }
  }

  function tick(now: number) {
    const boxes = boxesRef.current;
    const waves = wavesRef.current;
    const pointer = pointerRef.current;
    const rect = rectRef.current;
    const cellW = rect ? rect.width / GRID_COLUMNS : 0;
    const cellH = rect ? rect.height / PATTERN.length : 0;
    const last = lastFrameRef.current;
    lastFrameRef.current = now;
    const dt = last === null ? WAVE_FRAME_MS : Math.min(Math.max(now - last, 0), WAVE_MAX_DT);
    const factor = 1 - Math.pow(1 - WAVE_EASE, dt / WAVE_FRAME_MS);
    let busy = false;

    for (let index = 0; index < boxes.length; index++) {
      const box = boxes[index];
      if (!box) continue;
      let target = 0;
      if (pointer.active && cellW > 0) {
        const col = index % GRID_COLUMNS;
        const row = Math.floor(index / GRID_COLUMNS);
        const dx = (col + 0.5) * cellW - pointer.x;
        const dy = (row + 0.5) * cellH - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy) / cellW;
        if (distance < WAVE_RADIUS) {
          const falloff = 1 - distance / WAVE_RADIUS;
          target = falloff * falloff * (3 - 2 * falloff);
        }
      }

      const current = waves[index] ?? 0;
      let next = current;
      if (Math.abs(target - current) > WAVE_SETTLE) {
        next = current + (target - current) * factor;
        if (Math.abs(target - next) < WAVE_SETTLE) next = target;
        busy = true;
      } else if (current !== target) {
        next = target;
      }

      if (next !== current) {
        waves[index] = next;
        applyWave(box, next);
      }
    }

    if (busy) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      rafRef.current = null;
      lastFrameRef.current = null;
    }
  }

  function wake() {
    if (rafRef.current === null) {
      lastFrameRef.current = null;
      rafRef.current = requestAnimationFrame(tick);
    }
  }

  function updatePointer(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !fluidEnabledRef.current) return;
    let rect = rectRef.current;
    if (!rect) {
      refreshRect();
      rect = rectRef.current;
    }
    if (!rect) return;
    pointerRef.current.active = true;
    pointerRef.current.x = event.clientX - rect.left;
    pointerRef.current.y = event.clientY - rect.top;
    wake();
  }

  function releasePointer() {
    if (!pointerRef.current.active) return;
    pointerRef.current.active = false;
    wake();
  }

  return (
    <main className="index-page not-found-page">
      <SiteHeader />

      <section className="not-found content-wrap">
        <h1 className="sr-only">404</h1>

        <div className="not-found-graph">
          <div
            ref={gridRef}
            className="not-found-grid"
            aria-hidden="true"
            onPointerEnter={updatePointer}
            onPointerMove={updatePointer}
            onPointerLeave={releasePointer}
            onPointerCancel={releasePointer}
          >
            {PATTERN.flatMap((row, rowIndex) =>
              [...row].map((cell, colIndex) => {
                const index = rowIndex * GRID_COLUMNS + colIndex;
                return (
                  <span
                    key={index}
                    ref={(node) => {
                      boxesRef.current[index] = node;
                    }}
                    className="not-found-box"
                    data-level={LEVEL_BY_CELL[cell]}
                    style={{ animationDelay: `${colIndex * 16 + rowIndex * 10}ms` }}
                  />
                );
              }),
            )}
          </div>
        </div>

        <p className="not-found-copy">
          {t("It's not your fault, It looks like mom has been cleaning our website again so we can't find this page at the moment.")}
        </p>

        <div className="not-found-actions">
          <a className="index-cta-link" href="/">
            <ArrowLeft aria-hidden="true" /> {t("Back to home")}
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}