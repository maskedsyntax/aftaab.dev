"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * The profile photo. Hovering or focusing any element with a `data-logo`
 * attribute breaks it into dots, which rearrange into that project's logo.
 */

const PHOTO = "/portrait.webp";
const N = 136; // dots per side, close to the grain of the photo itself
const CELL = 5; // canvas pixels per dot
const SIZE = N * CELL;
const RADIUS = 0.56; // of a cell; above 0.5 neighbours touch, which keeps colours strong
const COUNT = N * N;
const DURATION = 300; // ms each dot takes to change
const SPREAD = 240; // ms for the change to cross the grid
const CATCH_UP = 110; // ms for the whole change during a quick sweep
const SWEEP = 400; // ms; hovers closer together than this count as a sweep

/** Per dot: radius as a fraction of the cell, then r, g, b */
type Frame = Float32Array;

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function readPixels(src: string): Promise<Uint8ClampedArray> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = N;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (!ctx) return reject(new Error("no 2d context"));
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, N, N);
      resolve(ctx.getImageData(0, 0, N, N).data);
    };
    img.onerror = reject;
    img.src = src;
  });
}

function dotFrame(px: Uint8ClampedArray) {
  const f = new Float32Array(COUNT * 4);
  for (let i = 0; i < COUNT; i++) {
    f[i * 4] = RADIUS * (px[i * 4 + 3] / 255);
    f.set(px.subarray(i * 4, i * 4 + 3), i * 4 + 1);
  }
  return f;
}

/** Distance of each pixel in a cell from the cell's centre. */
const CELL_DISTANCE = Float32Array.from({ length: CELL * CELL }, (_, i) =>
  Math.hypot(
    (i % CELL) - (CELL - 1) / 2,
    Math.floor(i / CELL) - (CELL - 1) / 2,
  ),
);

export function DotPortrait({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [photo, setPhoto] = useState(true);
  const [iconShape, setIconShape] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pixels = new Map<string, Promise<Uint8ClampedArray>>();
    const load = (src: string) => {
      let p = pixels.get(src);
      if (!p) {
        p = readPixels(src);
        p.catch(() => pixels.delete(src));
        pixels.set(src, p);
      }
      return p;
    };

    const image = ctx.createImageData(SIZE, SIZE);
    const now = new Float32Array(COUNT * 4);
    const from = new Float32Array(COUNT * 4);
    const delay = new Float32Array(COUNT);
    let target: Frame | null = null;
    let wanted = "";
    let started = 0;
    let lastTick = 0;
    let lastShow = -SWEEP;
    let duration = DURATION;
    let spread = SPREAD;
    let moving = false;
    let raf = 0;
    let alive = true;

    // Written straight to pixels: thousands of arc() calls per frame would stutter.
    const draw = () => {
      const out = image.data;
      for (let i = 0; i < COUNT; i++) {
        const o = i * 4;
        const reach = now[o] > 0 ? now[o] * CELL + 0.5 : 0;
        const corner = (Math.floor(i / N) * SIZE + (i % N)) * CELL;
        for (let p = 0; p < CELL_DISTANCE.length; p++) {
          const q = (corner + Math.floor(p / CELL) * SIZE + (p % CELL)) * 4;
          out[q] = now[o + 1];
          out[q + 1] = now[o + 2];
          out[q + 2] = now[o + 3];
          out[q + 3] = (reach - CELL_DISTANCE[p]) * 255; // clamped to 0–255
        }
      }
      ctx.putImageData(image, 0, 0);
    };

    const tick = (time: number) => {
      raf = 0;
      lastTick = time;
      if (moving && target) {
        const t = time - started;
        moving = t < duration + spread;
        for (let i = 0; i < COUNT; i++) {
          const p = Math.min(
            1,
            Math.max(0, (t - delay[i] * spread) / duration),
          );
          const k = ease(p);
          const o = i * 4;
          // Dots that were invisible take the new colour straight away.
          const hue = from[o] < 0.02 ? 1 : k;
          now[o] = from[o] + (target[o] - from[o]) * k;
          for (let c = 1; c < 4; c++) {
            now[o + c] = from[o + c] + (target[o + c] - from[o + c]) * hue;
          }
        }
      }
      draw();
      if (moving) schedule();
      else if (!wanted) setPhoto(true);
    };

    const schedule = () => {
      if (!raf && alive) raf = requestAnimationFrame(tick);
    };

    const show = (frame: Frame, animate: boolean, [ox, oy] = [0.5, 1.2]) => {
      target = frame;
      if (!animate || still.matches) {
        moving = false;
        now.set(frame);
        draw();
        if (!wanted) setPhoto(true);
        return;
      }
      from.set(now);
      // The change spreads from the side of the picture nearest the project.
      const farthest = Math.hypot(Math.max(ox, 1 - ox), Math.max(oy, 1 - oy));
      for (let i = 0; i < COUNT; i++) {
        const x = (i % N) / N - ox;
        const y = Math.floor(i / N) / N - oy;
        delay[i] = Math.hypot(x, y) / farthest;
      }
      // During a quick sweep, skip the wave. When interrupting a change, count
      // from the last frame so every frame makes progress however quickly the
      // hovers arrive.
      const time = performance.now();
      const sweeping = moving || time - lastShow < SWEEP;
      lastShow = time;
      duration = sweeping ? CATCH_UP : DURATION;
      spread = sweeping ? 0 : SPREAD;
      started = moving ? lastTick : time;
      moving = true;
      schedule();
    };

    const request = async (logo: string, animate = true, origin?: [number, number]) => {
      wanted = logo;
      try {
        const px = await load(logo ? `/logos/${logo}.webp` : PHOTO);
        if (!alive || wanted !== logo) return;
        setIconShape(logo !== "");
        if (logo) setPhoto(false);
        show(dotFrame(px), animate, origin);
      } catch {
        // A missing logo leaves the current picture in place.
      }
    };

    let leave = 0;
    const pick = (el: Element | null) => {
      const row = el?.closest<HTMLElement>("[data-logo]");
      window.clearTimeout(leave);
      if (row) {
        const logo = row.dataset.logo ?? "";
        if (logo === wanted) return;
        const box = canvas.getBoundingClientRect();
        const mid = row.getBoundingClientRect();
        const clamp = (v: number) => Math.min(1.2, Math.max(-0.2, v));
        request(logo, true, [
          clamp((mid.left + mid.width / 2 - box.left) / box.width),
          clamp((mid.top + mid.height / 2 - box.top) / box.height),
        ]);
      } else if (wanted) {
        leave = window.setTimeout(() => request(""), 140);
      }
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "mouse") pick(e.target as Element);
    };
    const onLeaveWindow = () => pick(null);
    const onFocus = (e: FocusEvent) => {
      const el = e.target as Element;
      if (el.matches(":focus-visible")) pick(el);
    };

    request("", false);

    // Read every logo ahead of time so a first quick sweep has nothing to wait for.
    const warm = window.setTimeout(() => {
      if (!window.matchMedia("(hover: hover)").matches) return;
      document.querySelectorAll<HTMLElement>("[data-logo]").forEach((el) => {
        load(`/logos/${el.dataset.logo}.webp`).catch(() => {});
      });
    }, 600);

    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    document.addEventListener("focusin", onFocus);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(leave);
      window.clearTimeout(warm);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener(
        "pointerleave",
        onLeaveWindow,
      );
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <div className={`relative aspect-square ${className ?? ""}`}>
      {/* Hidden once the photo has faded in, so no dots show past its corners. */}
      <canvas
        ref={ref}
        width={SIZE}
        height={SIZE}
        aria-hidden
        className="absolute inset-0 h-full w-full"
        style={{
          borderRadius: iconShape ? "23%" : "4%",
          opacity: photo ? 0 : 1,
          transition: `border-radius 400ms ease, opacity 0s ${photo ? 300 : 0}ms`,
        }}
      />
      <Image
        src={PHOTO}
        alt="Aftaab Siddiqui drinking from a mug"
        fill
        priority
        unoptimized
        className={`rounded-[4%] transition-opacity ${
          photo ? "opacity-100 duration-300" : "opacity-0 duration-150"
        }`}
      />
    </div>
  );
}
