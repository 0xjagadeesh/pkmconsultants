import Link from "next/link";

import { SectionLabel } from "@/components/blocks/section-label";
import { MaskRevealText } from "@/components/mask-reveal-text";
import { PkmDroplet } from "@/components/pkm-droplet";

/* ─────────────────────────────────────────────
   ICONS — solid glyphs built from separate pieces. Each discipline has its
   own hover / focus motion (fan spins, PKM droplet drops into ripples,
   flame sways, bolt splits and snaps back, camera pans). Off for reduced motion.
───────────────────────────────────────────── */
export type ServiceNavIcon = "hvac" | "phe" | "fps" | "elv" | "electrical";

/** One swept fan blade (pointing up); copies are rotated around the hub */
const FAN_BLADE = "M12 10.6C11.1 8 11.3 5.6 13.2 4.4c1.6 1.4 1.3 3.9-1.2 6.2Z";

/** Plumbing (phe) uses the PKM droplet logo instead, see Glyph */
const ICONS: Record<Exclude<ServiceNavIcon, "phe">, React.ReactNode> = {
  // HVAC: four-blade fan in a round housing — blades spin half a turn
  hvac: (
    <>
      <path
        d="M12 1.75a10.25 10.25 0 1 0 0 20.5 10.25 10.25 0 0 0 0-20.5Zm0 1.5a8.75 8.75 0 1 1 0 17.5 8.75 8.75 0 0 1 0-17.5Z"
        fillRule="evenodd"
      />
      <g className="pkm-i-spin">
        <path d={FAN_BLADE} />
        <path d={FAN_BLADE} transform="rotate(90 12 12)" />
        <path d={FAN_BLADE} transform="rotate(180 12 12)" />
        <path d={FAN_BLADE} transform="rotate(270 12 12)" />
      </g>
      <circle cx="12" cy="12" r="1.6" />
    </>
  ),
  // Fire protection: a single flame with its inner core — the flame sways
  // and the core flares up
  fps: (
    <>
      <path
        className="pkm-i-sway"
        d="M12 2.5c.6 3.2 2.6 4.9 4.2 6.9 1.4 1.8 2.3 3.8 2.3 6a6.5 6.5 0 0 1-13 0c0-2.6 1.2-4.6 2.7-6.2.2 1.6.9 2.8 2.1 3.4-.6-3.6.2-7 1.7-10.1ZM12 20.9a3.3 3.3 0 0 0 3.3-3.3c0-1.9-1.4-3.2-3.3-5.8-1.9 2.6-3.3 3.9-3.3 5.8a3.3 3.3 0 0 0 3.3 3.3Z"
        fillRule="evenodd"
      />
      <path
        className="pkm-i-flare"
        d="M12 20a2.4 2.4 0 0 1-2.4-2.4c0-1.4 1-2.3 2.4-4.3 1.4 2 2.4 2.9 2.4 4.3A2.4 2.4 0 0 1 12 20Z"
      />
    </>
  ),
  // ELV: CCTV camera (body + lens) on a wall bracket — camera pans
  elv: (
    <>
      <g className="pkm-i-pan">
        <path d="M3 7.6 15.6 4.4l1.6 5.8L4.6 13.4Z" />
        <path d="m17.6 6 3.3-.9.9 3.3-3.3.9Z" />
      </g>
      <path d="M8.4 13.2h1.8V17H5v-1.6h3.4Z" />
      <path d="M2.5 13.5h2v8h-2Z" />
    </>
  ),
  // Electrical: lightning bolt in two halves — halves split and snap back
  electrical: (
    <>
      <path className="pkm-i-split-a" d="M15 2 6 13.5h6.5Z" />
      <path className="pkm-i-split-b" d="M9 22 18 10.5h-6.5Z" />
    </>
  ),
};

const ICON_MOTION_CSS = `
@keyframes pkm-i-spin { to { transform: rotate(180deg); } }
@keyframes pkm-i-sway {
  0%, 100% { transform: skewX(0) scaleY(1); }
  30% { transform: skewX(-7deg) scaleY(1.06); }
  65% { transform: skewX(5deg) scaleY(0.97); }
}
@keyframes pkm-i-flare {
  0%, 100% { transform: scale(1); }
  40% { transform: scale(1.18, 1.35); }
}
@keyframes pkm-i-split-a {
  0%, 100% { transform: translate(0, 0); }
  40% { transform: translate(-2px, -2.5px); }
  70% { transform: translate(0.4px, 0.5px); }
}
@keyframes pkm-i-split-b {
  0%, 100% { transform: translate(0, 0); }
  40% { transform: translate(2px, 2.5px); }
  70% { transform: translate(-0.4px, -0.5px); }
}
@keyframes pkm-i-pan {
  0%, 100% { transform: rotate(0); }
  35% { transform: rotate(-14deg); }
  70% { transform: rotate(9deg); }
}
.pkm-i-spin { transform-box: view-box; transform-origin: 12px 12px; }
.pkm-i-sway { transform-box: fill-box; transform-origin: 50% 100%; }
.pkm-i-flare { transform-box: fill-box; transform-origin: 50% 100%; }
.pkm-i-pan { transform-box: view-box; transform-origin: 9.3px 13.2px; }
@media (prefers-reduced-motion: no-preference) {
  .group:is(:hover, :focus-visible) .pkm-i-spin { animation: pkm-i-spin 0.9s cubic-bezier(0.65, 0, 0.35, 1); }
  .group:is(:hover, :focus-visible) .pkm-i-sway { animation: pkm-i-sway 0.8s ease-in-out; }
  .group:is(:hover, :focus-visible) .pkm-i-flare { animation: pkm-i-flare 0.8s ease-in-out 0.1s; }
  .group:is(:hover, :focus-visible) .pkm-i-split-a { animation: pkm-i-split-a 0.7s cubic-bezier(0.65, 0, 0.35, 1); }
  .group:is(:hover, :focus-visible) .pkm-i-split-b { animation: pkm-i-split-b 0.7s cubic-bezier(0.65, 0, 0.35, 1); }
  .group:is(:hover, :focus-visible) .pkm-i-pan { animation: pkm-i-pan 1s ease-in-out; }
}
`;

function Glyph({ icon }: { icon: ServiceNavIcon }) {
  if (icon === "phe") {
    // Our logo is a droplet: drops fall in, then ripples spread on hover
    return <PkmDroplet className="h-5 w-auto lg:h-7" />;
  }
  return (
    <svg
      aria-hidden="true"
      className="size-6 fill-current lg:size-8"
      viewBox="0 0 24 24"
    >
      {ICONS[icon]}
    </svg>
  );
}

/* ─────────────────────────────────────────────
   TYPES
───────────────────────────────────────────── */
export type ServiceNavItem = {
  /** Shown as "02 /" — usually the discipline's position in the full list */
  number: string;
  title: string;
  href: string;
  icon: ServiceNavIcon;
};

type ServiceNavListProps = {
  /** Small eyebrow above the heading */
  label?: string;
  /** One string, or one string per line */
  title: string | string[];
  items: ServiceNavItem[];
  id?: string;
};

// One motion for every moving part, so wipe, text and icon land together
const MOTION =
  "transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

// "On" state for a row: mouse hover or keyboard focus
// (outgoing copy drops down out of view, incoming copy drops in from above)
const OUT = "group-hover:translate-y-full group-focus-visible:translate-y-full";
const IN =
  "-translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0";

/** A value that rolls top → bottom: dark copy out, light copy in. */
function Roll({
  children,
  from,
  to,
}: {
  children: React.ReactNode;
  from: string;
  to: string;
}) {
  return (
    <span className="relative block overflow-hidden">
      <span className={`block ${from} ${MOTION} ${OUT}`}>{children}</span>
      <span
        aria-hidden="true"
        className={`absolute inset-0 block ${to} ${MOTION} ${IN}`}
      >
        {children}
      </span>
    </span>
  );
}

/**
 * ServiceNavList2: same as ServiceNavList, but each discipline icon is built
 * from separate pieces with its own hover motion (see ICON_MOTION_CSS),
 * instead of a single glyph that rolls down.
 *
 * Light index of links (e.g. "next service"). Every row has its own blue
 * layer that wipes in top → bottom on hover / focus (and leaves downward);
 * the number, title and icon roll down with the same timing. Pure CSS, so
 * each row animates independently and other rows never change.
 */
export function ServiceNavList2({
  label = "Next service",
  title,
  items,
  id,
}: ServiceNavListProps) {
  const lines = Array.isArray(title) ? title : [title];

  return (
    <section
      className="border-[#121212]/15 border-b bg-[#f7fbff] text-[#121212]"
      data-nav-tone="light"
      id={id}
    >
      <style href="pkm-service-nav-list-2" precedence="default">
        {ICON_MOTION_CSS}
      </style>
      {/* Heading */}
      <div className="px-6 pt-14 pb-12 sm:px-10 lg:px-10 lg:pt-24 lg:pb-20">
        <SectionLabel>{label}</SectionLabel>
        <MaskRevealText
          className="m-0 mt-6 font-extrabold font-metropolis text-[#121212] text-[clamp(2rem,5vw,4rem)] leading-[1.04] tracking-[-0.035em]"
          lines={lines}
        />
      </div>

      {/* Rows */}
      <nav aria-label={lines.join(" ")}>
        <ul className="m-0 list-none border-[#121212]/15 border-t p-0">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                className="group relative grid min-h-11 grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-x-4 overflow-hidden border-[#121212]/15 border-b px-6 py-4 no-underline outline-none focus-visible:ring-2 focus-visible:ring-[#261CC1] focus-visible:ring-inset sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:px-10 lg:py-5"
                href={item.href}
              >
                {/* Row wipe: grows from the top on enter, exits at the bottom */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-[#261CC1] group-hover:origin-top group-hover:scale-y-100 group-focus-visible:origin-top group-focus-visible:scale-y-100 ${MOTION}`}
                />

                {/* Number */}
                <span className="relative font-bold font-metropolis text-[1.1rem] tracking-tight lg:text-[clamp(1.4rem,2.4vw,2.4rem)]">
                  <Roll from="text-[#121212]" to="text-[#f7fbff]">
                    {item.number}
                    <span className="ml-2 lg:ml-3">/</span>
                  </Roll>
                </span>

                {/* Title */}
                <span className="relative font-extrabold font-metropolis text-[1.15rem] leading-[1.25] tracking-[-0.025em] lg:text-[clamp(1.4rem,2.4vw,2.4rem)]">
                  <Roll from="text-[#121212]" to="text-[#f7fbff]">
                    {item.title}
                  </Roll>
                </span>

                {/* Icon square: its own white wipe; glyph turns blue and plays its motion */}
                <span
                  aria-hidden="true"
                  className="relative flex size-11 items-center justify-center overflow-hidden bg-[#121212]/[0.06] lg:size-16"
                >
                  <span
                    className={`absolute inset-0 origin-bottom scale-y-0 bg-[#f7fbff] group-hover:origin-top group-hover:scale-y-100 group-focus-visible:origin-top group-focus-visible:scale-y-100 ${MOTION}`}
                  />
                  <span className="relative text-[#121212]/60 transition-colors duration-300 group-hover:text-[#261CC1] group-focus-visible:text-[#261CC1]">
                    <Glyph icon={item.icon} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
