"use client";

import { motion, useReducedMotion, type Transition } from "motion/react";

/**
 * Four small animated drawings of what goes wrong. They are SVG, so each scales to whatever
 * room its card has. With reduced motion they hold still.
 */

const INK = "#172033";
const BLUE = "#4169E1";
const VIOLET = "#8057E8";
const LINE = "#d9ddee";
const RED = "#e4572e";

/** An endless loop, or nothing when motion is reduced. */
function useLoop() {
  const reduce = useReducedMotion();
  return (keyframes: Record<string, (number | string)[]>, duration: number, extra: Transition = {}) =>
    reduce ? {} : { animate: keyframes, transition: { duration, repeat: Infinity, ease: "easeInOut" as const, ...extra } };
}

function Art({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 240 170" className="size-full" role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );
}

function Pill({ x, y, w, text, color = RED }: { x: number; y: number; w: number; text: string; color?: string }) {
  return (
    <>
      <rect x={x} y={y} width={w} height="20" rx="10" fill={color} />
      <text x={x + w / 2} y={y + 13.5} textAnchor="middle" fontSize="10" fontWeight="600" fill="#fff">
        {text}
      </text>
    </>
  );
}

/** Three search windows, and a magnifier that keeps hopping between them. */
export function SearchArt() {
  const loop = useLoop();
  const windows = [
    { x: 6, y: 26, tilt: -6 },
    { x: 136, y: 14, tilt: 5 },
    { x: 70, y: 74, tilt: -2 },
  ];
  return (
    <Art label="A search repeated across three different windows">
      {windows.map((w, i) => (
        <g key={i} transform={`translate(${w.x} ${w.y}) rotate(${w.tilt} 49 36)`}>
          <rect width="98" height="72" rx="8" fill="#fff" stroke={LINE} />
          {[10, 18, 26].map((cx) => (
            <circle key={cx} cx={cx} cy="9" r="2.5" fill={LINE} />
          ))}
          <rect x="9" y="17" width="80" height="11" rx="5.5" fill="#eef1fb" />
          {[36, 47, 58].map((y, n) => (
            <motion.rect key={y} x="9" y={y} width={76 - n * 16} height="5" rx="2.5" fill={LINE} {...loop({ opacity: [0.35, 1, 0.35] }, 2.4, { delay: i * 0.5 + n * 0.15 })} />
          ))}
        </g>
      ))}
      <motion.g {...loop({ x: [40, 172, 108, 40], y: [52, 40, 100, 52] }, 5)} initial={{ x: 40, y: 52 }}>
        <circle r="17" fill="rgb(65 105 225 / 0.14)" stroke={BLUE} strokeWidth="4" />
        <line x1="12" y1="12" x2="24" y2="24" stroke={BLUE} strokeWidth="5" strokeLinecap="round" />
      </motion.g>
    </Art>
  );
}

/** A phone that rings out, over and over. */
export function CallArt() {
  const loop = useLoop();
  return (
    <Art label="A phone ringing with nobody answering">
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} cx="78" cy="82" r="38" fill="none" stroke={BLUE} strokeWidth="1.5" initial={{ opacity: 0 }} {...loop({ scale: [1, 1.9], opacity: [0.7, 0] }, 2.1, { delay: i * 0.7, ease: "easeOut" })} />
      ))}
      <motion.g {...loop({ rotate: [0, -9, 8, -6, 4, 0, 0] }, 1.4)} style={{ originX: "50%", originY: "50%" }}>
        <rect x="54" y="30" width="48" height="104" rx="11" fill={INK} />
        <rect x="59" y="39" width="38" height="84" rx="5" fill="#fff" />
        <circle cx="78" cy="65" r="12" fill="#e8eefc" />
        <text x="78" y="92" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={INK}>
          Calling…
        </text>
        <circle cx="78" cy="108" r="7" fill={RED} />
      </motion.g>
      {["Supplier 1", "Supplier 2", "Supplier 3"].map((name, i) => (
        <motion.g key={name} initial={{ opacity: 1 }} {...loop({ opacity: [0, 1, 1, 0], x: [14, 0, 0, 0] }, 4.2, { delay: i * 0.7, times: [0, 0.15, 0.85, 1] })}>
          <rect x="140" y={40 + i * 32} width="94" height="26" rx="8" fill="#fff" stroke={LINE} />
          <path d={`M149 ${49 + i * 32} l8 8 m0 -8 l-8 8`} stroke={RED} strokeWidth="2" strokeLinecap="round" />
          <text x="164" y={51 + i * 32} fontSize="8.5" fontWeight="600" fill={INK}>
            {name}
          </text>
          <text x="164" y={61 + i * 32} fontSize="7.5" fill="#78809a">
            No answer
          </text>
        </motion.g>
      ))}
    </Art>
  );
}

/** Brochures fly out and land, unopened, on a growing pile. */
export function BrochureArt() {
  const loop = useLoop();
  return (
    <Art label="Brochures being sent and piling up unread">
      {[
        [138, 124, -7],
        [142, 112, 5],
        [136, 100, -3],
        [141, 88, 8],
      ].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x + 35} ${y + 10})`}>
          <rect x={x} y={y} width="72" height="20" rx="3" fill="#fff" stroke={LINE} />
          <rect x={x + 7} y={y + 7} width="30" height="5" rx="2.5" fill="#c9b8f6" />
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <motion.g key={i} initial={{ opacity: 0 }} {...loop({ x: [0, 60, 116], y: [0, -46, 36], rotate: [-8, 14, 4], opacity: [0, 1, 0] }, 3, { delay: i })}>
          <rect x="28" y="56" width="42" height="54" rx="4" fill="#fff" stroke={VIOLET} strokeWidth="1.5" />
          <rect x="34" y="63" width="30" height="16" rx="2" fill="#efe9fd" />
          {[86, 93, 100].map((y) => (
            <rect key={y} x="34" y={y} width="30" height="3" rx="1.5" fill={LINE} />
          ))}
        </motion.g>
      ))}
      <rect x="18" y="112" width="62" height="22" rx="6" fill={VIOLET} />
      <text x="49" y="126" textAnchor="middle" fontSize="9" fontWeight="600" fill="#fff">
        20 sent
      </text>
      <motion.g {...loop({ scale: [1, 1.08, 1] }, 1.8)}>
        <Pill x={146} y={52} w={60} text="0 replies" />
      </motion.g>
    </Art>
  );
}

/** One business, many places, and none of the lines quite reach. */
export function PlatformsArt() {
  const loop = useLoop();
  const places = [
    { x: 40, y: 32, name: "Social" },
    { x: 200, y: 28, name: "Directory" },
    { x: 34, y: 134, name: "Chat group" },
    { x: 204, y: 130, name: "Website" },
    { x: 120, y: 150, name: "Listing app" },
  ];
  return (
    <Art label="One business spread across five disconnected platforms">
      {places.map((p, i) => (
        <g key={p.name}>
          {/* The line stops short of the business */}
          <motion.line x1={p.x} y1={p.y} x2={p.x + (120 - p.x) * 0.55} y2={p.y + (82 - p.y) * 0.55} stroke={VIOLET} strokeWidth="1.5" strokeDasharray="4 5" {...loop({ strokeDashoffset: [0, -36], opacity: [0.8, 0.2, 0.8] }, 2.6, { delay: i * 0.3, ease: "linear" })} />
          <motion.g {...loop({ y: [0, i % 2 ? 5 : -5, 0] }, 3 + i * 0.3)}>
            <rect x={p.x - 32} y={p.y - 12} width="64" height="24" rx="8" fill="#fff" stroke={LINE} />
            <text x={p.x} y={p.y + 3.5} textAnchor="middle" fontSize="9" fontWeight="600" fill={INK}>
              {p.name}
            </text>
          </motion.g>
        </g>
      ))}
      <circle cx="120" cy="82" r="20" fill="#efe9fd" stroke={VIOLET} strokeWidth="1.5" />
      <path d="M111 80 l9 -5 9 5 v11 l-9 5 -9 -5 z M111 80 l9 5 9 -5 M120 85 v11" fill="none" stroke={VIOLET} strokeWidth="1.6" strokeLinejoin="round" />
    </Art>
  );
}
