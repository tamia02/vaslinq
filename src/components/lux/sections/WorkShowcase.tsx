"use client";

import { useNearViewport } from "../motion/useNearViewport";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FEATURED, MORE_WORK } from "../work";
import { useReducedMotion } from "../motion/useReducedMotion";

const projects = [...FEATURED, ...MORE_WORK.slice(0, 2)];
const count = projects.length;
const wrap = (i: number) => ((i % count) + count) % count;

export default function WorkShowcase({ standalone = false }: { standalone?: boolean }) {
  const track = useRef<HTMLElement>(null);
  const near = useNearViewport(track, standalone);
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const shift = useRef(0);
  const advance = useRef<(direction: number) => void>(() => {});
  const Title = standalone ? "h1" : "h2";
  const project = projects[index];

  useEffect(() => {
    if (!near) return;
    const section = track.current!;
    const stage = section.firstElementChild as HTMLElement;
    const slides = section.querySelectorAll<HTMLElement>(".reel-slide");
    let frame = 0, position = shift.current, current = -1;
    function paint() {
      frame = 0;
      const travel = section.offsetHeight - stage.offsetHeight;
      const t = !reduced && travel > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel)) : 0;
      // Four stops on the scroll path. Arrows can explore the entire portfolio at any stop.
      const step = t * 3;
      if (current !== -1 && (t === 0 || t === 1) && position === shift.current + step) return;
      const fraction = Math.min(1, Math.max(0, (step % 1 - .12) / .76));
      const target = shift.current + Math.floor(step) + fraction * fraction * (3 - 2 * fraction);
      position = reduced || Math.abs(target - position) < .002 ? target : position + (target - position) * .23;
      const active = wrap(Math.round(position));
      if (active !== current) {
        current = active;
        setIndex(active);
      }
      slides.forEach((slide, i) => {
        const d = wrap(i - position + count / 2) - count / 2;
        const distance = Math.abs(d);
        if (distance >= 2) {
          slide.style.visibility = "hidden";
          return;
        }
        slide.style.visibility = "visible";
        slide.style.zIndex = String(Math.round(100 - distance * 45));
        slide.style.transform = `perspective(1400px) translate3d(${d * 94}%,${distance * 4}%,${-distance * 240}px) rotateY(${-d * 32}deg) scale(${1 - distance * .14})`;
        slide.style.opacity = String(Math.min(1 - distance * .35, 2 - distance));
      });
      if (position !== target) requestPaint();
    }
    function requestPaint() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    advance.current = (delta) => { shift.current += delta; requestPaint(); };
    const observer = new ResizeObserver(requestPaint);
    observer.observe(section);
    observer.observe(stage);
    paint();
    if (!reduced) window.addEventListener("scroll", requestPaint, { passive: true });
    return () => {
      window.removeEventListener("scroll", requestPaint);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [near, reduced]);

  return (
    <section ref={track} id="work" className="work-reel" aria-label="Selected work" aria-roledescription="carousel">
      <div className="reel-stage">
        <div className="reel-heading">
          <Title className="display">Selected <span className="serif-accent">work.</span></Title>
          {standalone ? <a href="#industry">By industry ↓</a> : <Link href="/work">All projects ↗</Link>}
        </div>
        <div className="reel-space">
          {projects.map((p, i) => (
            <div key={p.slug} aria-hidden={i !== index} className="reel-slide" style={{ background: `linear-gradient(125deg,#fff,${p.tone}55)` }}>
              <div className="reel-browser">
                <div><i /><i /><i /><span>{new URL(p.url).hostname.replace(/^www\./, "")}</span></div>
                {!near && !i && <noscript><img src={p.image} alt={p.name + " website preview"} width="900" height="540" /></noscript>}
                {near && <img src={p.image} srcSet={p.reelImage ? p.reelImage + " 840w, " + p.image + (p.slug === "gharleads" ? " 1876w" : " 1440w") : undefined} sizes={p.reelImage ? "(max-width: 640px) 88vw, 900px" : undefined} alt={p.name + " website preview"} loading={standalone && i === 0 ? "eager" : "lazy"} width="900" height="540" />}
              </div>
            </div>
          ))}
          <a className="reel-hit" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name}`} />
          {[-1,1].map(d => <button key={d} type="button" className="reel-edge" aria-label={d === 1 ? "Show project on right" : "Show project on left"} tabIndex={-1} onClick={() => advance.current(d)} />)}
        </div>
        <div className="reel-caption">
          <div aria-live="polite" aria-atomic="true">
            <p>{project.industry} · {project.kind}</p>
            <a href={project.url} target="_blank" rel="noopener noreferrer">{project.name} ↗</a>
          </div>
          <div className="reel-controls">
            <button type="button" onClick={() => advance.current(-1)} aria-label="Previous project">←</button>
            <span>{String(index + 1).padStart(2,"0")} / {count}</span>
            <button type="button" onClick={() => advance.current(1)} aria-label="Next project">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
