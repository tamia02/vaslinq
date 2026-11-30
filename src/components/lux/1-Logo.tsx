"use client";

import type { SVGProps } from "react";
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "./brandPaths";

const MARK_VIOLET = "M13 8.1 13 17.4 9.3 17.5 8 15.4 4 8.1zM13.8 17.4 13.8 8.1 14.7 8 15 8.4 19.9 17.4zM19.6 23.7 12.8 23.7 9.8 18.4 19.7 18.3zM20.6 23.6 20.6 18.7 22.2 21.1 23.5 23.6zM23.5 30.2 16.5 30.2 13.3 24.8 23.5 24.6z";
const MARK_MINT = "M34.7 8.1 34.6 17.4 28.1 17.5 29.1 15.4 33.2 8.1zM35.4 17.4 35.4 8 43.6 7.9 44 8.1 43.8 8.4 38.9 17.3zM35.3 23.8 28.4 23.8 28.4 18.4 38.3 18.3zM27.6 19.3 27.6 23.7 24.5 23.8 24.6 23.2 27.4 18.4zM27.6 24.6 27.6 30.2 24.4 30.2 24.3 24.6zM31.8 30.2 28.4 30.2 28.4 24.6 34.8 24.5zM31.3 31 26.9 39 24.4 40.1 24.4 31.1zM16.9 31.1 23.5 31.1 23.4 40 21.4 39z";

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

