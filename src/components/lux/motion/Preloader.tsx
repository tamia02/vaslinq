"use client";

import { useEffect, useState } from "react";
import { LogoMark, Wordmark } from "../Logo";
import { usePathname } from "next/navigation";
import StudioOpening from "./StudioOpening";

function finish() {
  try { sessionStorage.setItem("vx-intro", "1"); } catch {}
  document.documentElement.dataset.intro = "seen";
}

export default function Preloader() {
  const [show, setShow] = useState(true);
  const home = usePathname() === "/";
  useEffect(() => {
    if (document.documentElement.dataset.intro === "seen" || location.hash || window.scrollY > 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      setShow(false);
      return;
    }
    const timer = window.setTimeout(() => { finish(); setShow(false); }, home ? 6000 : 1100);
    return () => window.clearTimeout(timer);
  }, [home]);

  if (show && home) return <StudioOpening onDone={() => { finish(); setShow(false); }} />;

  return show ? (
    <div aria-hidden="true" className="vx-preloader" onClick={finish}>
      <div><LogoMark size={82} /><Wordmark className="text-[48px]" /></div>
    </div>
  ) : null;
}

export function introDelay() {
  return typeof document !== "undefined" && document.documentElement.dataset.intro !== "seen" ? .55 : 0;
}
