"use client";

import { useEffect, useRef } from "react";
import { noise, rankColour, rankLabel } from "./rank";

/**
 * The footer's wordmark, spelt out in search positions. It climbs from 20+ to the top
 * three as you scroll in; the cursor knocks places down the page and they climb back.
 */
export default function RankWord({ word = "Shan" }: { word?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const family = getComputedStyle(document.body).fontFamily;
    type Cell = { x: number; y: number; on: boolean; best: number; hit: number; shown: number };
    let cells: Cell[] = [];
    let cols = 0;
    let size = 0;
    let raf = 0;
    let last = 0;
    let p = 0;
    let pointer: { x: number; y: number } | null = null;

    /** Draws the word small and off-screen, then keeps every grid place it covers. */
    function layout() {
      const width = canvas!.clientWidth;
      cols = width < 700 ? 46 : 88;
      size = width / cols;
      const k = 10;
      const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
      const font = (px: number) => `800 ${px}px ${family}`;
      probe.font = font(100);
      const dot = 0.3; // the brand dot, in ems
      const ems = probe.measureText(word).width / 100 + dot + 0.06;
      const em = ((cols - 2) * k) / ems;
      const rows = Math.ceil((em * 0.74) / k) + 2;
      probe.canvas.width = cols * k;
      probe.canvas.height = rows * k;
      probe.font = font(em);
      const base = (rows - 1) * k;
      probe.fillText(word, k, base);
      probe.beginPath();
      // Centred on a grid place, so it comes out round.
      const r = Math.round((dot / 2) * (em / k)) * k + k / 2;
      probe.arc(cols * k - k - r, base - r, r, 0, 7);
      probe.fill();

      const dpr = Math.min(2, window.devicePixelRatio);
      canvas!.width = width * dpr;
      canvas!.height = rows * size * dpr;
      canvas!.style.aspectRatio = `${cols} / ${rows}`;
      c!.scale(dpr, dpr);
      c!.textAlign = "center";
      c!.textBaseline = "middle";
      c!.font = `700 ${size * 0.5}px ${family}`;
      const ink = probe.getImageData(0, 0, cols * k, rows * k).data;
      cells = Array.from({ length: cols * rows }, (_, i) => {
        const x = i % cols;
        const y = Math.floor(i / cols);
        let cover = 0;
        for (let a = 1; a < k; a += 2) for (let b = 1; b < k; b += 2) cover += ink[((y * k + b) * cols * k + x * k + a) * 4 + 3] > 127 ? 1 : 0;
        return { x, y, on: cover >= 12, best: 1 + Math.floor(noise(i) * 3), hit: 0, shown: -1 };
      });
    }

    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const r = canvas!.getBoundingClientRect();
      const goal = still ? 1 : Math.min(1, Math.max(0, (window.innerHeight - r.top) / (r.height * 1.05)));
      p += (goal - p) * (still ? 1 : 1 - Math.exp(-dt * 7));
      for (const cell of cells) {
        if (pointer && !still) {
          const d = Math.hypot((cell.x + 0.5) * size - pointer.x, (cell.y + 0.5) * size - pointer.y);
          const reach = Math.max(46, size * 4.5);
          if (d < reach) cell.hit = Math.max(cell.hit, 1 - d / reach);
        }
        cell.hit = Math.max(0, cell.hit - dt * 0.75);
        const climbed = Math.min(1, Math.max(0, p * 1.5 - (cell.x / cols) * 0.45 - noise(cell.x * 7 + cell.y * 13) * 0.05));
        const rank = Math.round(Math.min(21, 21 - (21 - cell.best) * climbed + cell.hit * 22));
        const shown = cell.on ? rank : cell.hit > 0.05 ? 100 + Math.round(cell.hit * 8) : 0;
        if (shown === cell.shown) continue;
        cell.shown = shown;
        const x = cell.x * size;
        const y = cell.y * size;
        c!.clearRect(x, y, size, size);
        c!.beginPath();
        c!.arc(x + size / 2, y + size / 2, cell.on ? size * 0.46 : size * (0.1 + Math.max(0, cell.hit) * 0.24), 0, 7);
        c!.fillStyle = cell.on ? rankColour(rank) : cell.hit > 0.05 ? rankColour(21 - cell.hit * 18) : "#3b443e";
        c!.fill();
        if (cell.on && size > 12) {
          c!.fillStyle = "#0a0b0d";
          c!.fillText(rankLabel(rank).replace("+", ""), x + size / 2, y + size / 2 + 0.5);
        }
      }
      raf = requestAnimationFrame(frame);
    }

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    const ro = new ResizeObserver(() => {
      // Only the width matters: the height follows from it.
      if (Math.abs(canvas.clientWidth / cols - size) > 0.01) layout();
    });
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const leave = () => {
      pointer = null;
    };
    let gone = false;
    document.fonts
      .load(`800 100px ${family}`)
      .catch(() => {})
      .then(() => {
        if (gone) return;
        layout();
        io.observe(canvas);
        ro.observe(canvas);
      });
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [word]);

  return <canvas ref={ref} className="block aspect-[88/26] w-full touch-pan-y" aria-hidden />;
}
