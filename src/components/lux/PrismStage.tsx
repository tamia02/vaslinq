"use client";

import { useEffect, useRef, useState } from "react";

import { loadPrism } from "./loadPrism";
import type { PrismShape } from "./prism";
import "./prism.css";

const labels = {
  mark: "The Vaslix V assembled from violet and mint glass tiles",
  knot: "A fluted violet and mint ribbon woven into a three-dimensional knot",
  crystal: "A voice waveform in violet and mint glass",
  ring: "Two interlocking links representing connected workflows",
  block: "Three stacked layers representing a software product",
};

export default function PrismStage({ shape = "knot" }: { shape?: PrismShape }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const resumeAnimation = useRef<(() => void) | null>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (nav.connection?.saveData || (nav.deviceMemory ?? 8) < 4 || navigator.hardwareConcurrency < 4) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function start(node: HTMLCanvasElement) {
      const loaded = await loadPrism(node, shape, () => !disposed, () => setReady(true));
      if (!loaded || disposed) { loaded?.dispose(); return; }
      const scene = loaded;
      let x = 0, y = 0, time = 0, frame = 0, last = 0;
      let dragging = false, visible = true, startX = 0, startY = 0;
      let scrollAngle = 0;
      const draw = () => {
        if (!pausedRef.current && !reduced.matches && !dragging) {
          scrollAngle = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
        }
        scene.draw(time, x + scrollAngle * (shape === "mark" ? 2.4 : 3.6), y + scrollAngle * .85, scrollAngle);
      };
      function tick(now: number) {
        frame = 0;
        if (!visible || pausedRef.current || dragging || document.hidden || disposed) return;
        if (now - last >= 1000 / 32) {
          time += Math.min((now - last) / 1000, 0.06);
          last = now;
          draw();
        }
        frame = requestAnimationFrame(tick);
      }
      function resume() {
        if (!frame) frame = requestAnimationFrame(tick);
      }
      function resize() {
        scene.resize(Math.min(1400, Math.round(node.clientWidth * Math.min(devicePixelRatio,2))));
        draw();
      }
      function down(e: PointerEvent) {
        if (!e.isPrimary || e.button !== 0) return;
        node.setPointerCapture(e.pointerId);
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
      }
      function move(e: PointerEvent) {
        if (!dragging || !e.isPrimary) return;
        x += (e.clientX - startX) * .009;
        y += (e.clientY - startY) * .009;
        startX = e.clientX;
        startY = e.clientY;
        draw();
      }
      function up() { dragging = false; resume(); }
      function keys(e: KeyboardEvent) {
        if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key)) return;
        e.preventDefault();
        if (e.key === "Home") x = y = 0;
        else if (e.key === "ArrowLeft" || e.key === "ArrowRight") x += e.key === "ArrowRight" ? .25 : -.25;
        else y += e.key === "ArrowDown" ? .25 : -.25;
        draw();
      }
      function preference() {
        pausedRef.current = reduced.matches;
        setPaused(reduced.matches);
        resume();
      }
      const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); });
      const ro = new ResizeObserver(resize);
      io.observe(node);
      ro.observe(node);
      node.addEventListener("pointerdown", down);
      node.addEventListener("pointermove", move);
      node.addEventListener("lostpointercapture", up);
      node.addEventListener("keydown", keys);
      resumeAnimation.current = resume;
      document.addEventListener("visibilitychange", resume);
      reduced.addEventListener("change", preference);
      cleanup = () => {
        cancelAnimationFrame(frame);
        io.disconnect();
        ro.disconnect();
        node.removeEventListener("pointerdown", down);
        node.removeEventListener("pointermove", move);
        node.removeEventListener("lostpointercapture", up);
        node.removeEventListener("keydown", keys);
        resumeAnimation.current = null;
        document.removeEventListener("visibilitychange", resume);
        reduced.removeEventListener("change", preference);
        scene.dispose();
      };
      preference();
      resize();
    }
    // Keep the static hero ready underneath the curtain. Delay its WebGL
    // context until the opening has finished using the GPU.
    // Keep the poster while the sculpture is below the fold on small screens.
    const near = new IntersectionObserver(entries => {
      if (disposed || !entries.some(entry => entry.isIntersecting)) return;
      near.disconnect();
      start(el).catch(() => { if (!disposed) setReady(false); });
    }, { rootMargin:"160px" });
    const mount = () => near.observe(el);
    const opening = document.querySelector(".vx-opening");
    let curtain: MutationObserver | undefined;
    if (opening?.clientHeight) {
      curtain = new MutationObserver(() => {
        if (document.documentElement.dataset.intro !== "seen") return;
        curtain?.disconnect();
        mount();
      });
      curtain.observe(document.documentElement, {attributes:true, attributeFilter:["data-intro"]});
    } else mount();
    return () => { disposed = true; near.disconnect(); curtain?.disconnect(); cleanup?.(); };
  }, [shape]);

  return (
    <div className="prism-stage">
      <div className="prism-art">
        <picture>
          <source media="(max-width: 480px)" srcSet={shape === "knot" ? "/3d/vaslix-prism-540.webp" : shape === "mark" ? "/3d/vaslix-mark-460.webp" : `/3d/vaslix-${shape}-600.webp`} />
          <img src={`/3d/vaslix-${shape === "knot" ? "prism" : shape}.webp`} srcSet={shape === "knot" ? "/3d/vaslix-prism-540.webp 540w, /3d/vaslix-prism-small.webp 760w, /3d/vaslix-prism.webp 1300w" : shape === "mark" ? undefined : `/3d/vaslix-${shape}-600.webp 600w, /3d/vaslix-${shape}.webp 950w`} sizes="(max-width: 640px) 92vw, 820px" width="1300" height="1300" fetchPriority="high" alt={labels[shape]} hidden={ready} />
        </picture>
        <canvas ref={canvas} tabIndex={ready ? 0 : -1} aria-hidden={!ready} aria-label="Rotate sculpture with the arrow keys or drag. Press Home to reset." className={ready ? "is-ready" : ""} />
      </div>
      {ready && <div className="prism-controls">
        <svg width="23" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M6 5 2 9l4 4M18 5l4 4-4 4M2 9h20"/></svg>
        Drag to rotate
        <button type="button" aria-label={paused ? "Play 3D animation" : "Pause 3D animation"} onClick={() => {
          pausedRef.current = !paused;
          setPaused(!paused);
          if (paused) resumeAnimation.current?.();
        }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={paused ? "M4 2L14 8 4 14Z" : "M4 2h3v12H4zM9 2h3v12H9z"}/></svg>
        </button>
      </div>}
    </div>
  );
}
