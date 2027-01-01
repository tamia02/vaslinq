"use client";

import { useEffect, useRef } from "react";
import { loadPrism } from "./loadPrism";
import { useNearViewport } from "./motion/useNearViewport";
import { useReducedMotion } from "./motion/useReducedMotion";

type ServiceShape = "block" | "crystal" | "ring";

export default function ServiceSculpture({ shape, index }: { shape: ServiceShape; index: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const near = useNearViewport(canvas, false, 120);
  const reduced = useReducedMotion();
  useEffect(() => {
    const node = canvas.current;
    const card = node?.closest("a");
    if (!near || !node || !card || reduced) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (nav.connection?.saveData || (nav.deviceMemory ?? 8) < 4 || navigator.hardwareConcurrency < 4) return;
    // Mobile WebKit can display the same WebGL frame on all three tiles.
    // Use each tile's own render and let CSS animate it during scrolling.
    if (nav.vendor === "Apple Computer, Inc." && window.matchMedia("(max-width: 767px)").matches) return;

    let scene: ReturnType<typeof import("./prism").createPrism> | undefined;
    let visible = false, disposed = false, loading = false;
    let frame = 0, last = 0, until = 0, time = 0;
    let aimX = 0, aimY = 0, x = 0, y = 0, over = 0, focus = 0;
    function tick(now: number) {
      frame = 0;
      if (!visible || !scene || document.hidden || disposed) return;
      if (now - last >= 32) {
        time += Math.min(.06, (now - last) / 1000);
        last = now;
        const bounds = card!.getBoundingClientRect();
        const travel = Math.max(0, Math.min(1, (innerHeight - bounds.top) / (innerHeight + bounds.height)));
        const angle = (travel - .5) * (shape === "ring" ? 3.4 : 2.2);
        x += (aimX - x) * .15;
        y += (aimY - y) * .15;
        focus += (over - focus) * .15;
        const activity = .24 + .23 * Math.sin(time * 2 + index + travel * 7) + .52 * focus;
        scene.draw(time, angle + x, y - angle * .24, 0, { activity });

      }
      if (now < until) frame = requestAnimationFrame(tick);
    }
    function play(duration: number) {
      if (!scene || !visible || disposed) return;
      until = Math.max(until, performance.now() + duration);
      if (!frame) frame = requestAnimationFrame(tick);
    }
    function resize() {
      scene?.resize(Math.min(620, Math.round(node!.clientWidth * Math.min(devicePixelRatio, 1.7))));
      play(300);
    }
    function move(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const box = card!.getBoundingClientRect();
      aimX = (event.clientX - box.left) / box.width - .5;
      aimY = (event.clientY - box.top) / box.height - .5;
      engage();
    }
    function engage() { over = 1; play(2400); }
    function reset() { over = aimX = aimY = 0; play(1100); }
    function scroll() { play(600); }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) return;
      if (scene) return play(3200);
      if (loading) return;
      loading = true;
      loadPrism(node, shape, () => !disposed, () => node.classList.add("painted")).then(loaded => {
        if (disposed) { loaded?.dispose(); return; }
        scene = loaded;
        resize();
        play(3800);
      }).catch(() => { /* Keep the matching WebP if WebGL is unavailable. */ });
    });
    const size = new ResizeObserver(resize);
    size.observe(node);
    observer.observe(card);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", reset);
    card.addEventListener("focus", engage);
    card.addEventListener("blur", reset);
    window.addEventListener("scroll", scroll, { passive:true });
    document.addEventListener("visibilitychange", scroll);
    return () => {
      disposed = true;
      size.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", reset);
      card.removeEventListener("focus", engage);
      card.removeEventListener("blur", reset);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", scroll);
      node.classList.remove("painted");
      scene?.dispose();
    };
  }, [shape, reduced, index, near]);

  return (
    <div className="service-object" aria-hidden="true">
      <span className="service-no">0{index + 1}</span>
      <div className="service-halo"><i /><i /></div>
      <div className="service-model">
        {!near && <noscript><img src={`/3d/vaslix-${shape}-320.webp`} alt="" width={360} height={360} /></noscript>}
        {near && <img src={`/3d/vaslix-${shape}.webp`} srcSet={`/3d/vaslix-${shape}-320.webp 320w, /3d/vaslix-${shape}-600.webp 600w, /3d/vaslix-${shape}.webp 950w`} sizes="(max-width: 640px) 38vw, 340px" alt="" width={360} height={360} loading="lazy" />}
        <canvas ref={canvas} />
      </div>
    </div>
  );
}
