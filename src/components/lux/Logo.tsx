"use client";

import type { SVGProps } from "react";
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "./brandPaths";

import { MARK_VIOLET, MARK_MINT } from "./brandMark";

type MarkProps = { size?: number; variant?: "color" | "white" | "ink"; tile?: boolean } & SVGProps<SVGSVGElement>;

// Vaslix mark: tiled V in violet and mint (traced from the approved Sketchly
// logo, 30 Nov 2026). `tile` renders the ink app-icon version.
export function LogoMark({ size = 36, variant = "color", tile = false, ...rest }: MarkProps) {
  const color = variant === "color";
  const solid = variant === "white" ? "#FFFFFF" : "#110E24";
  const paths = (
    <>
      <path d={MARK_MINT} fill={color ? "#A3E4C6" : solid} fillOpacity={color ? 1 : 0.62} />
      <path d={MARK_VIOLET} fill={color ? "#8F4AC0" : solid} />
    </>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" {...rest}>
      {tile ? (
        <>
          <rect width="48" height="48" rx="13" fill="#110E24" />
          <g transform="translate(5.2 5.6) scale(0.79)">{paths}</g>
        </>
      ) : (
        paths
      )}
    </svg>
  );
}

// Outlined "vaslix" wordmark (Manrope ExtraBold). Sized by font-size: the
// word's x-height tracks roughly 0.62em; colour follows currentColor.
export function Wordmark({ className = "", ...rest }: { className?: string } & SVGProps<SVGSVGElement>) {
  const [, , w, h] = WORDMARK_VIEWBOX.split(" ").map(Number);
  return (
    <svg
      viewBox={WORDMARK_VIEWBOX}
      className={`inline-block ${className}`}
      style={{ height: "0.95em", width: `${(0.95 * w) / h}em` }}
      fill="currentColor"
      role="img"
      aria-label="Vaslix"
      {...rest}
    >
      <path d={WORDMARK_PATH} />
    </svg>
  );
}

