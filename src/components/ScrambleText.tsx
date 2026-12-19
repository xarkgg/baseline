import { Fragment, useLayoutEffect, useRef } from "react";

const SCRAMBLE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#/%+=*?<>[]{}";
const SCRAMBLE_DURATION = 150;
const SCRAMBLE_TICK = 45;
const SCRAMBLE_SETTLE_START = 0.72;

type ScrambleChar = { target: string; random: string; settleAt: number; order: number };

function randomChar() {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)] ?? "#";
}

export default function ScrambleText({ text }: { text: string }) {
  const words = text.split(" ");
  const liveRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useLayoutEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof window.requestAnimationFrame !== "function") return;

    const characters: ScrambleChar[][] = [];
    let order = 0;
    for (const word of words) {
      const row: ScrambleChar[] = [];
      for (const char of word) {
        if (char === " ") {
          row.push({ target: char, random: " ", settleAt: 0, order: -1 });
          continue;
        }
        row.push({ target: char, random: randomChar(), settleAt: 0, order });
        order += 1;
      }
      characters.push(row);
    }

    const visibleCount = Math.max(order - 1, 1);
    const start = performance.now();
    const settleStart = SCRAMBLE_DURATION * SCRAMBLE_SETTLE_START;
    const settleWindow = SCRAMBLE_DURATION - settleStart;
    for (const row of characters) {
      for (const item of row) {
        if (item.order >= 0) {
          item.settleAt = start + settleStart + (settleWindow * item.order) / visibleCount;
        }
      }
    }

    liveRefs.current.forEach((element, index) => {
      if (!element) return;
      const row = characters[index] ?? [];
      element.textContent = row.map((item) => (item.order < 0 ? item.target : item.random)).join("");
    });

    let lastScramble = start;
    let rafId = 0;

    const render = (now: number) => {
      const refreshRandom = now - lastScramble >= SCRAMBLE_TICK;
      if (refreshRandom) lastScramble = now;
      let allSettled = true;

      words.forEach((word, wordIndex) => {
        const row = characters[wordIndex] ?? [];
        let output = "";
        for (const item of row) {
          if (item.order < 0) {
            output += item.target;
          } else if (now >= item.settleAt) {
            output += item.target;
          } else {
            allSettled = false;
            if (refreshRandom) item.random = randomChar();
            output += item.random;
          }
        }
        const element = liveRefs.current[wordIndex];
        if (element && element.textContent !== output) element.textContent = output;
      });

      if (allSettled) {
        liveRefs.current.forEach((element, index) => {
          if (element) element.textContent = words[index] ?? "";
        });
        return;
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [text]);

  return (
    <span className="scramble-text" aria-hidden="true">
      {words.map((word, index) => (
        <Fragment key={`${text}-${index}`}>
          {index > 0 ? " " : null}
          <span className="scramble-word" data-word={word}>
            <span
              className="scramble-live"
              ref={(node) => {
                liveRefs.current[index] = node;
              }}
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}