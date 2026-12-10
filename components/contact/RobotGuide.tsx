/** A small scripted guide robot. Pure SVG + CSS animation, no AI involved. */
export default function RobotGuide({ talking }: { talking: boolean }) {
  return (
    <svg
      viewBox="0 0 160 190"
      className="robot-float h-auto w-full"
      role="img"
      aria-label="Firdy, the Alfirdaus guide robot"
    >
      <ellipse cx="80" cy="180" rx="34" ry="6" className="robot-shadow fill-black/50" />

      {/* antenna */}
      <line x1="80" y1="24" x2="80" y2="42" className="stroke-gold" strokeWidth="3" strokeLinecap="round" />
      <circle cx="80" cy="17" r="7" className="robot-antenna fill-gold-light" />

      {/* ears */}
      <rect x="21" y="72" width="10" height="26" rx="5" className="fill-gold/70" />
      <rect x="129" y="72" width="10" height="26" rx="5" className="fill-gold/70" />

      {/* head */}
      <rect x="30" y="42" width="100" height="78" rx="26" className="fill-ink-raised stroke-gold/60" strokeWidth="2.5" />
      <rect x="42" y="54" width="76" height="54" rx="18" className="fill-ink" />

      {/* eyes */}
      <g className="robot-eyes">
        <rect x="54" y="70" width="14" height="18" rx="7" className="fill-emerald-light" />
        <rect x="92" y="70" width="14" height="18" rx="7" className="fill-emerald-light" />
      </g>

      {/* mouth */}
      {talking ? (
        <rect x="70" y="95" width="20" height="5" rx="2.5" className="robot-mouth fill-gold-light" />
      ) : (
        <path d="M68 96 Q80 104 92 96" fill="none" className="stroke-gold-light" strokeWidth="3" strokeLinecap="round" />
      )}

      {/* neck + body */}
      <rect x="68" y="120" width="24" height="10" rx="3" className="fill-gold/50" />
      <rect x="44" y="128" width="72" height="46" rx="18" className="fill-ink-raised stroke-gold/60" strokeWidth="2.5" />
      <circle cx="80" cy="151" r="8" className="robot-core fill-emerald-light" />

      {/* arms */}
      <rect x="26" y="134" width="14" height="32" rx="7" className="fill-gold/70" />
      <g className="robot-wave">
        <rect x="120" y="134" width="14" height="32" rx="7" className="fill-gold/70" />
      </g>
    </svg>
  );
}
