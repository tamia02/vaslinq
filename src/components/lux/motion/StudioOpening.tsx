"use client";

import { useEffect, useRef } from "react";
import { loadPrism } from "../loadPrism";
import { Wordmark } from "../Logo";

const ease = (v: number) => {
  const t = Math.min(1, Math.max(0, v));
  return t * t * (3 - 2 * t);
};

export default function StudioOpening({ onDone }: { onDone: () => void }) {
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const close = useRef(onDone);
  useEffect(() => { close.current = onDone; }, [onDone]);

  useEffect(() => {
    const screen = viewport.current!;
    const node = canvas.current!;
    if (!screen.offsetHeight) return;
    let scene: ReturnType<typeof import("../prism").createPrism> | undefined;
    let disposed = false, frame = 0, lastDraw = -100;
    const start = performance.now();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const resize = () => scene?.resize(Math.min(960, Math.round(node.clientWidth * Math.min(2, devicePixelRatio))));
    if (!nav.connection?.saveData && (nav.deviceMemory ?? 8) >= 4 && navigator.hardwareConcurrency >= 4) {
      loadPrism(node, "mark", () => !disposed, () => node.classList.add("painted")).then(loaded => {
        if (disposed || performance.now() - start > 2800) { loaded?.dispose(); return; }
        scene = loaded;
        resize();
      }).catch(() => { /* The rendered still also follows the opening choreography. */ });
    }
    let height = screen.clientHeight || 1;
    const observer = new ResizeObserver(() => { height = screen.clientHeight || 1; resize(); });
    observer.observe(node);

    // A native, contained scroll surface lets a swipe accelerate the timeline
    // without eating the first screen of the homepage or changing scrollY.
    let position = 0, previous = start;
    let scroll = screen.scrollTop;
    const onScroll = () => { scroll = screen.scrollTop; };
    screen.addEventListener("scroll", onScroll, { passive: true });
    function animate(now: number) {
      const elapsed = Math.max(0, now - start);
      const target = Math.min(1, elapsed / 4650 + scroll / height);
      const maxStep = Math.max(0, Math.min(.1, (now - previous) / 650));
      previous = now;
      position += Math.max(-maxStep, Math.min(maxStep, target - position));
      if (position >= 1 || reduced.matches) { close.current(); return; }
      const assemble = ease(position / .21);
      const rise = ease((position - .32) / .30);
      const words = ease((position - .42) / .22);
      const leave = ease((position - .78) / .22);
      const style = screen.style;
      style.setProperty("--travel", String(position));
      style.setProperty("--lift", String(rise));
      style.setProperty("--type", String(words));
      style.setProperty("--exit", String(leave));
      style.setProperty("--arrive", String(assemble));
      if (scene && now - lastDraw > 30) {
        lastDraw = now;
        scene.draw(position * 7, (assemble - 1) * 1.15 + rise * .72 + leave * 1.5,
          (1 - assemble) * .45 - rise * .24, Math.sin(rise * Math.PI) * .24, { opening: position });

      }
      frame = requestAnimationFrame(animate);
    }
    function keyboard(event: KeyboardEvent) {
      if (event.key === "Escape" || event.key === "Tab") close.current();
      if (["ArrowDown","PageDown"].includes(event.key)) {
        event.preventDefault();
        screen.scrollBy({top:screen.clientHeight / 3,behavior:"smooth"});
      }
    }
    window.addEventListener("keydown", keyboard);
    frame = requestAnimationFrame(animate);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", keyboard);
      screen.removeEventListener("scroll", onScroll);
      observer.disconnect();
      scene?.dispose();
    };
  }, []);

  return (
    <div className="vx-opening" ref={viewport} data-lenis-prevent="" role="region" aria-label="Vaslix introduction">
      <div className="opening-scene">
        <div className="opening-top">
          <Wordmark className="text-[28px] sm:text-[34px]" />
          <button type="button" onClick={onDone}>Skip intro <span aria-hidden="true">↗</span></button>
        </div>
        <div className="opening-center" aria-hidden="true">
          <div className="opening-orbit"><i /><i /></div>
          <div className="opening-orbit second"><i /><i /></div>
          <div className="opening-mark">
            <img src="/3d/vaslix-mark.webp" srcSet="/3d/vaslix-mark-460.webp 460w, /3d/vaslix-mark.webp 950w" sizes="(max-width: 640px) 56vw, 720px" alt="" width={950} height={950} fetchPriority="high" />
            <canvas ref={canvas} />
          </div>
          <div className="opening-title">Software <span className="serif-accent">&amp; AI</span></div>
        </div>
        <button type="button" className="opening-advance" onClick={() => viewport.current?.scrollBy({top:window.innerHeight * .55,behavior:"smooth"})}>
          Scroll to explore <span aria-hidden="true">↓</span>
        </button>
        <div className="opening-progress" />
      </div>
    </div>
  );
}
