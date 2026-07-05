// A hand-built illustration standing in for a photograph — a dispensary shelf
// rendered in the app's own palette, so it never depends on an external image
// host and always looks intentional rather than stock.
export default function HeroIllustration() {
  return (
    <svg viewBox="0 0 520 360" width="100%" height="100%" role="img" aria-label="Illustration of a dispensary shelf with labelled bottles and capsules">
      <defs>
        <linearGradient id="shelfWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#125349" />
          <stop offset="100%" stopColor="#0b3b36" />
        </linearGradient>
        <linearGradient id="bottleGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3f8f6" />
          <stop offset="100%" stopColor="#e7f3ee" />
        </linearGradient>
      </defs>

      <rect width="520" height="360" rx="28" fill="#0f463f" />

      {/* Back wall glow */}
      <ellipse cx="260" cy="120" rx="230" ry="140" fill="#146356" opacity="0.55" />

      {/* Top shelf */}
      <rect x="40" y="150" width="440" height="14" rx="4" fill="url(#shelfWood)" />
      <rect x="40" y="164" width="440" height="6" fill="#0b3b36" opacity="0.6" />

      {/* Bottom shelf */}
      <rect x="40" y="290" width="440" height="14" rx="4" fill="url(#shelfWood)" />
      <rect x="40" y="304" width="440" height="6" fill="#0b3b36" opacity="0.6" />

      {/* --- Top shelf items --- */}
      {/* Amber bottle */}
      <g transform="translate(78,96)">
        <rect x="0" y="14" width="34" height="54" rx="6" fill="#c9862a" />
        <rect x="8" y="0" width="18" height="16" rx="3" fill="#7c8d89" />
        <rect x="4" y="30" width="26" height="16" rx="2" fill="#fbebd0" />
      </g>

      {/* Tall pine bottle */}
      <g transform="translate(132,80)">
        <rect x="0" y="18" width="30" height="70" rx="6" fill="url(#bottleGlass)" />
        <rect x="7" y="4" width="16" height="16" rx="3" fill="#2f9382" />
        <rect x="5" y="46" width="20" height="20" rx="2" fill="#146356" opacity="0.85" />
      </g>

      {/* Row of capsules standing */}
      <g transform="translate(182,110)">
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${i * 20}, 0)`}>
            <rect x="0" y="0" width="14" height="40" rx="7" fill={i % 2 === 0 ? "#e2a63b" : "#1c7c6c"} />
            <rect x="0" y="20" width="14" height="20" rx="7" fill="#f3f8f6" />
          </g>
        ))}
      </g>

      {/* Clay jar */}
      <g transform="translate(270,90)">
        <rect x="0" y="20" width="38" height="60" rx="8" fill="#c1502e" />
        <rect x="6" y="4" width="26" height="18" rx="4" fill="#b8492b" />
        <rect x="4" y="40" width="30" height="18" rx="2" fill="#f7e2da" />
      </g>

      {/* Second tall bottle */}
      <g transform="translate(330,78)">
        <rect x="0" y="20" width="28" height="72" rx="6" fill="url(#bottleGlass)" />
        <rect x="6" y="4" width="16" height="18" rx="3" fill="#7c8d89" />
        <rect x="4" y="48" width="20" height="18" rx="2" fill="#146356" opacity="0.8" />
      </g>

      {/* Box */}
      <g transform="translate(378,112)">
        <rect x="0" y="0" width="52" height="38" rx="4" fill="#fbebd0" />
        <rect x="0" y="0" width="52" height="11" rx="4" fill="#e2a63b" />
        <line x1="8" y1="22" x2="44" y2="22" stroke="#c9862a" strokeWidth="2" />
        <line x1="8" y1="29" x2="34" y2="29" stroke="#c9862a" strokeWidth="2" />
      </g>

      {/* --- Bottom shelf items --- */}
      <g transform="translate(70,224)">
        <rect x="0" y="0" width="52" height="52" rx="4" fill="#e7f3ee" />
        <rect x="0" y="0" width="52" height="14" rx="4" fill="#1c7c6c" />
        <circle cx="26" cy="34" r="10" fill="none" stroke="#146356" strokeWidth="2.5" />
        <path d="M26 27 v14 M19 34 h14" stroke="#146356" strokeWidth="2.5" />
      </g>

      <g transform="translate(140,208)">
        <rect x="0" y="16" width="30" height="68" rx="6" fill="url(#bottleGlass)" />
        <rect x="7" y="0" width="16" height="18" rx="3" fill="#c1502e" />
        <rect x="5" y="44" width="20" height="18" rx="2" fill="#125349" opacity="0.85" />
      </g>

      <g transform="translate(190,236)">
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={i * 16} cy="0" r="7" fill={i % 2 === 0 ? "#1c7c6c" : "#e2a63b"} />
        ))}
      </g>

      <g transform="translate(300,214)">
        <rect x="0" y="10" width="40" height="66" rx="8" fill="#e2a63b" />
        <rect x="8" y="0" width="24" height="16" rx="4" fill="#c9862a" />
        <rect x="5" y="34" width="30" height="18" rx="2" fill="#fbebd0" />
      </g>

      <g transform="translate(360,222)">
        <rect x="0" y="0" width="64" height="54" rx="6" fill="#f7e2da" />
        <rect x="0" y="0" width="64" height="14" rx="6" fill="#c1502e" />
        <line x1="10" y1="30" x2="54" y2="30" stroke="#c1502e" strokeWidth="2" />
        <line x1="10" y1="38" x2="42" y2="38" stroke="#c1502e" strokeWidth="2" />
      </g>

      {/* Floating capsule accent, top right */}
      <g transform="translate(430,52) rotate(20)">
        <rect x="0" y="0" width="46" height="20" rx="10" fill="#f3f8f6" />
        <path d="M23 0 H36 A10 10 0 0 1 36 20 H23 Z" fill="#1c7c6c" />
      </g>
    </svg>
  );
}
