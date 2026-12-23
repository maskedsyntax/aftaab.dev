"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import Link from "next/link";

// ─── grid constants ───────────────────────────────────────────────────────────
const COLS = 20;
const ROWS = 20;
const CELL = 20;
const W = COLS * CELL; // 400
const H = ROWS * CELL; // 400
const TICK = 115; // ms per step

// ─── direction vectors ────────────────────────────────────────────────────────
type Pt = { x: number; y: number };
const R: Pt = { x: 1, y: 0 };
const L: Pt = { x: -1, y: 0 };
const U: Pt = { x: 0, y: -1 };
const D: Pt = { x: 0, y: 1 };

// Chosen to read on both the light and dark board, so a theme change needs no redraw.
const DOT = "rgba(138,138,148,0.22)";
const SNAKE = "138,138,148";
const FOOD = "#f5a800";

function randomFood(snake: Pt[]): Pt {
  let p: Pt;
  do { p = { x: (Math.random() * COLS) | 0, y: (Math.random() * ROWS) | 0 }; }
  while (snake.some(s => s.x === p.x && s.y === p.y));
  return p;
}

type Phase = "idle" | "playing" | "dead";

interface GameState {
  snake: Pt[];
  dir: Pt;
  next: Pt;
  food: Pt;
  score: number;
  phase: Phase;
}

const makeInitial = (): GameState => ({
  snake: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }],
  dir: R, next: R,
  food: { x: 15, y: 10 },
  score: 0,
  phase: "idle",
});

export function Snake404() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gs        = useRef<GameState>(makeInitial());
  const ticker    = useRef<ReturnType<typeof setInterval> | null>(null);

  const [phase, setPhase] = useState<Phase>("idle");
  const [score, setScore] = useState(0);
  const [best,  setBest]  = useState(0);

  // ── draw ──────────────────────────────────────────────────────────────────
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const { snake, food } = gs.current;

    const dot = (x: number, y: number, r: number, fill: string) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc((x + 0.5) * CELL, (y + 0.5) * CELL, r, 0, Math.PI * 2);
      ctx.fill();
    };

    ctx.clearRect(0, 0, W, H);
    for (let x = 0; x < COLS; x++) {
      for (let y = 0; y < ROWS; y++) dot(x, y, 1.6, DOT);
    }
    snake.forEach((seg, i) => {
      const fade = 1 - (i / snake.length) * 0.6;
      dot(seg.x, seg.y, i === 0 ? 9 : 7.5, `rgba(${SNAKE},${fade.toFixed(2)})`);
    });
    dot(food.x, food.y, 8, FOOD);
  }, []);

  // ── stop ticker ───────────────────────────────────────────────────────────
  const stop = useCallback(() => {
    if (ticker.current) { clearInterval(ticker.current); ticker.current = null; }
  }, []);

  // ── start / restart ───────────────────────────────────────────────────────
  const startGame = useCallback(() => {
    gs.current = { ...makeInitial(), phase: "playing" };
    setPhase("playing");
    setScore(0);
    stop();
    draw();
    ticker.current = setInterval(() => {
      const s = gs.current;
      if (s.phase !== "playing") return;

      s.dir = s.next;
      const head: Pt = {
        x: (s.snake[0].x + s.dir.x + COLS) % COLS,
        y: (s.snake[0].y + s.dir.y + ROWS) % ROWS,
      };

      // self-collision → game over
      if (s.snake.some(seg => seg.x === head.x && seg.y === head.y)) {
        s.phase = "dead";
        setBest(b => Math.max(b, s.score));
        setPhase("dead");
        stop();
        draw();
        return;
      }

      const ate = head.x === s.food.x && head.y === s.food.y;
      s.snake = [head, ...s.snake];
      if (ate) {
        s.score++;
        s.food = randomFood(s.snake);
        setScore(s.score);
      } else {
        s.snake.pop();
      }
      draw();
    }, TICK);
  }, [draw, stop]);

  // ── keyboard ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const startKeys = new Set([" ", "Enter", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"]);
    const dirMap: Record<string, Pt> = {
      ArrowUp: U, w: U, W: U,
      ArrowDown: D, s: D, S: D,
      ArrowLeft: L, a: L, A: L,
      ArrowRight: R, d: R, D: R,
    };

    const onKey = (e: KeyboardEvent) => {
      const s = gs.current;
      if (s.phase !== "playing") {
        if (startKeys.has(e.key)) { e.preventDefault(); startGame(); }
        return;
      }
      const nd = dirMap[e.key];
      if (!nd) return;
      if (nd.x === -s.dir.x && nd.y === -s.dir.y) return; // no 180°
      e.preventDefault();
      s.next = nd;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [startGame]);

  // ── touch / swipe ─────────────────────────────────────────────────────────
  useEffect(() => {
    let sx = 0, sy = 0;
    const onTouchStart = (e: TouchEvent) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; };
    const onTouchEnd   = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      const s  = gs.current;

      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
        if (s.phase !== "playing") startGame();
        return;
      }
      if (s.phase !== "playing") return;
      const nd: Pt = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? R : L) : (dy > 0 ? D : U);
      if (nd.x === -s.dir.x && nd.y === -s.dir.y) return;
      s.next = nd;
    };

    const el = canvasRef.current;
    el?.addEventListener("touchstart", onTouchStart, { passive: true });
    el?.addEventListener("touchend",   onTouchEnd,   { passive: true });
    return () => {
      el?.removeEventListener("touchstart", onTouchStart);
      el?.removeEventListener("touchend",   onTouchEnd);
    };
  }, [startGame]);

  // ── initial render + cleanup ──────────────────────────────────────────────
  useEffect(() => { draw(); return stop; }, [draw, stop]);

  return (
    <div className="mx-auto w-full max-w-[400px]">
      <h1 className="text-[2rem] font-medium leading-tight tracking-[-0.03em]">
        This page doesn’t exist
      </h1>
      <p className="mt-3 text-soft">
        Go back to the{" "}
        <Link href="/" className="text-link">
          home page
        </Link>
        , or play a round of snake.
      </p>

      <div className="relative mt-8 overflow-hidden rounded-3xl bg-wash">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="block w-full touch-none select-none"
          aria-label="Snake game"
        />
        {phase !== "playing" && (
          <button
            type="button"
            onClick={startGame}
            className="absolute inset-0 grid place-items-center"
          >
            <span className="rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium text-paper">
              {phase === "dead" ? "Play again" : "Play"}
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 flex justify-between text-sm tabular-nums text-soft">
        <span>Arrow keys or swipe</span>
        <span>
          Score {score}
          {best > 0 && `, best ${best}`}
        </span>
      </p>
    </div>
  );
}
