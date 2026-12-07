/**
 * PKM droplet logo mark (same artwork as PkmMark / the navbar logo), split
 * into pieces so it can animate in order:
 *   1. the ripples clear, then the three drops fall in from above, one
 *      after another, into their places;
 *   2. once the drops have landed, the ripples spread out from the inside
 *      ring to the outside ring and settle into the full logo.
 *
 * The motion plays while an ancestor with the `group` class is hovered or
 * keyboard-focused (e.g. a link row), or once on mount when `play` is set.
 * Off for reduced motion (the full logo just shows).
 */

const DROPLET_CSS = `
@keyframes pkm-droplet-fall {
  0% { transform: translateY(-160px); opacity: 0; }
  25% { opacity: 1; }
  100% { transform: translateY(0); opacity: 1; }
}
@keyframes pkm-droplet-wave {
  0% { transform: scale(0.55); opacity: 0; }
  60% { transform: scale(1.05); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
}
.pkm-droplet-ring {
  transform-box: fill-box;
  transform-origin: 50% 35%;
}
@media (prefers-reduced-motion: no-preference) {
  .group:is(:hover, :focus-visible) .pkm-droplet-drop,
  .pkm-droplet-play .pkm-droplet-drop {
    animation: pkm-droplet-fall 0.42s cubic-bezier(0.55, 0, 1, 0.45) both;
  }
  .group:is(:hover, :focus-visible) .pkm-droplet-ring,
  .pkm-droplet-play .pkm-droplet-ring {
    animation: pkm-droplet-wave 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  /* Drops: top (small) first, each lands a beat after the last */
  .pkm-droplet-d1 { animation-delay: 0.1s !important; }
  .pkm-droplet-d2 { animation-delay: 0.2s !important; }
  /* Waves: start as the last drop lands (0.2s + 0.42s), inside to outside */
  .pkm-droplet-r0 { animation-delay: 0.58s !important; }
  .pkm-droplet-r1 { animation-delay: 0.68s !important; }
  .pkm-droplet-r2 { animation-delay: 0.78s !important; }
  .pkm-droplet-r3 { animation-delay: 0.88s !important; }
}
`;

/** Drops, smallest (top) to largest (bottom) */
const DROPS = [
  "M521,105.17c1.15-13.4-20-14.19-19.79-.73-.27,12.54,19.18,13.19,19.79.73",
  "M533.38,171.19c1-29.69-44.44-30.53-44.55-.82,0,28.68,43.54,29.4,44.55.82",
  "M547.19,268.1c1-47.91-72.11-48.76-72.25-.85,0,46.85,71.19,47.6,72.25.85",
];

/** Ripples, innermost to outermost */
const RINGS = [
  "M585.78,475c49.73,55,1,138.58-74.71,136.28C433.75,613.8,385.5,526.7,438.7,472.51l.34.4c-32.19,11.48-64.46,32.75-76.71,66-13.51,36.51,6.94,72.64,37,93.53,61.38,43.08,159.46,43.95,221.79,2.34,30.55-20.23,52.28-55.71,39.87-92.75-11.24-33.49-42.82-55.45-74.6-67.6",
  "M652.66,472.73c145.43,91.26,25.63,233-141.59,228.13-168.18,5-287.45-138.29-140.22-228.93l.13.12C126.49,562.43,264.77,776.37,511.12,767.68c245,8.62,384.57-203.66,141.85-295",
  "M251.76,757c-170.3-150.57-4-338.37,225.27-348.92l.17.12,34.81-59,35,59,.22,0c228.5,11.43,393.09,199.21,222.89,349l.31,0c277.15-164.43,52.86-422.8-259-413.58-311.27-9.17-536,248.31-259.9,413.1",
  "M205.51,378.19c-277.3,194.63-27.95,470.12,305.56,461.38C843.65,848.2,1093.41,574.22,818,379.07l0-.15C956.84,440.63,1074,587,977.28,735.14c-177.84,258.91-752.85,258.79-930.54,0C-50.1,586.94,67.32,440.59,206.09,378.92",
];

export function PkmDroplet({
  className = "",
  play = false,
}: {
  className?: string;
  /** Play once on mount instead of waiting for a group hover */
  play?: boolean;
}) {
  return (
    <>
      <style href="pkm-droplet" precedence="default">
        {DROPLET_CSS}
      </style>
      <svg
        aria-hidden="true"
        className={`${play ? "pkm-droplet-play " : ""}${className}`}
        fill="currentColor"
        viewBox="0 0 1001.49 834.55"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="translate(-11.26 -94.72)">
          {DROPS.map((d, i) => (
            <path
              className={`pkm-droplet-drop${i ? ` pkm-droplet-d${i}` : ""}`}
              d={d}
              key={d}
            />
          ))}
          {RINGS.map((d, i) => (
            <path
              className={`pkm-droplet-ring pkm-droplet-r${i}`}
              d={d}
              key={d}
            />
          ))}
        </g>
      </svg>
    </>
  );
}
