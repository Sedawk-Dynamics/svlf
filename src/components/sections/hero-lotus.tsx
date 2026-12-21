"use client";

import { motion, useReducedMotion } from "motion/react";
import { getImageProps } from "next/image";

const PETAL = "M320 590 C206 500 188 330 320 112 C452 330 434 500 320 590Z";
const VEINS = [-54, -36, -18, 0, 18, 36, 54];

type Petal = {
  angle: number;
  scale: number;
  delay: number;
  fill: "gold" | "amber" | "navy" | { image: string; focus: string };
};

/** Back to front, so each petal tucks behind the next, as in the SVL mark. */
const petals: Petal[] = [
  { angle: -78, scale: 0.66, delay: 0.35, fill: "navy" },
  { angle: 78, scale: 0.66, delay: 0.35, fill: "navy" },
  { angle: -53, scale: 0.8, delay: 0.25, fill: "gold" },
  { angle: 53, scale: 0.8, delay: 0.25, fill: "amber" },
  { angle: -27, scale: 0.92, delay: 0.15, fill: { image: "/images/fort.jpg", focus: "xMidYMin slice" } },
  { angle: 27, scale: 0.92, delay: 0.15, fill: { image: "/images/facade.jpg", focus: "xMidYMid slice" } },
  { angle: 0, scale: 1, delay: 0, fill: { image: "/images/tower.jpg", focus: "xMidYMid slice" } },
];

/**
 * SVG <image> can't use next/image, so take the URL the image optimizer would serve: resized for a
 * petal on a 2x screen and sent as AVIF or WebP, instead of the full-size JPEG.
 */
function optimized(src: string) {
  return getImageProps({ src, alt: "", width: 420, height: 420 }).props.src;
}

const LINE ="M6 520 L132 428 L226 466 L372 300 L452 336 L604 148";
const nodes = [
  [132, 428],
  [226, 466],
  [372, 300],
  [452, 336],
];

function PetalShape({ petal, index }: { petal: Petal; index: number }) {
  const { angle, scale, fill } = petal;
  const place = `rotate(${angle} 320 590) translate(320 590) scale(${scale}) translate(-320 -590)`;
  const clip = `petal-clip-${index}`;

  if (typeof fill === "object") {
    const rad = (angle * Math.PI) / 180;
    const size = 500;
    const cx = Math.round(320 + Math.sin(rad) * 240 * scale);
    const cy = Math.round(590 - Math.cos(rad) * 240 * scale);
    return (
      <>
        <clipPath id={clip}>
          <path d={PETAL} transform={place} />
        </clipPath>
        <image
          href={optimized(fill.image)}
          x={cx - size / 2}
          y={cy - size / 2}
          width={size}
          height={size}
          preserveAspectRatio={fill.focus}
          clipPath={`url(#${clip})`}
        />
        <path d={PETAL} transform={place} fill="none" stroke="#fff" strokeWidth={9} strokeLinejoin="round" />
      </>
    );
  }

  return (
    <g transform={place}>
      <path d={PETAL} fill={`url(#lotus-${fill})`} stroke="#fff" strokeWidth={10} strokeLinejoin="round" />
      {VEINS.map((v) => (
        <path
          key={v}
          d={`M320 570 C${320 + v * 1.5} 470 ${320 + v * 1.6} 330 320 150`}
          fill="none"
          stroke={fill === "navy" ? "#fbd739" : "#fff"}
          strokeOpacity={fill === "navy" ? 0.4 : 0.5}
          strokeWidth={1.4}
        />
      ))}
    </g>
  );
}

/**
 * The lotus and rising arrow of the SVL logo, rebuilt as the hero visual.
 * Decorative: the line does not represent real figures.
 */
export function HeroLotus({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const still = { duration: 0 };
  return (
    <svg
      viewBox="-40 40 720 640"
      className={className}
      role="img"
      aria-label="Lotus flower inspired by the SVL logo, its petals framing Rajasthan's Amber Fort and modern architecture, crossed by a rising golden arrow"
    >
      <defs>
        <linearGradient id="lotus-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbd739" />
          <stop offset="1" stopColor="#f0ae19" />
        </linearGradient>
        <linearGradient id="lotus-amber" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0ae19" />
          <stop offset="1" stopColor="#b97506" />
        </linearGradient>
        <linearGradient id="lotus-navy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#143055" />
          <stop offset="1" stopColor="#0c2140" />
        </linearGradient>
      </defs>

      <g fill="none" stroke="#143055">
        <circle cx="320" cy="360" r="262" strokeOpacity="0.12" />
        <circle cx="320" cy="360" r="312" strokeOpacity="0.28" strokeDasharray="1 11" strokeWidth="5" />
      </g>
      <g className="orbit" style={{ transformOrigin: "320px 360px" }}>
        <circle cx="320" cy="48" r="7" fill="#f0ae19" />
        <circle cx="50" cy="516" r="4" fill="#143055" />
      </g>
      <g
        className="orbit"
        style={
          { transformOrigin: "320px 360px", animationDirection: "reverse", "--orbit": "44s" } as React.CSSProperties
        }
      >
        <circle cx="582" cy="360" r="5" fill="#143055" />
      </g>

      {petals.map((p, i) => (
        <g
          key={p.angle}
          className="petal"
          style={{ "--fold": `${-p.angle * 0.8}deg`, "--delay": `${p.delay}s` } as React.CSSProperties}
        >
          <PetalShape petal={p} index={i} />
        </g>
      ))}

      {/* The water beneath the flower, from the logo */}
      <g fill="#143055">
        <path d="M-6 586 C120 648 236 584 352 606 C420 619 466 646 490 676 C430 636 356 628 286 634 C170 644 66 652 -6 586Z" />
        <path d="M646 586 C570 632 490 622 404 616 L436 636 C520 640 592 640 646 586Z" />
      </g>

      {/* Rising arrow: white keyline then gold, as in the logo */}
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        {[
          { stroke: "#fff", width: 17 },
          { stroke: "#f0ae19", width: 7 },
        ].map((s) => (
          <g key={s.stroke} stroke={s.stroke} strokeWidth={s.width}>
            <motion.path
              d={LINE}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={reduced ? still : { duration: 1.7, delay: 1, ease: [0.45, 0, 0.15, 1] }}
            />
            <motion.path
              d="M556 152 L606 146 L604 198"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={reduced ? still : { duration: 0.3, delay: 2.5 }}
            />
          </g>
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={y}
          r={8}
          fill="#143055"
          stroke="#fff"
          strokeWidth={4}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={reduced ? still : { type: "spring", stiffness: 320, damping: 18, delay: 1.5 + i * 0.22 }}
        />
      ))}
    </svg>
  );
}
