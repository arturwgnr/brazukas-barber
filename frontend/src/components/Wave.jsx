// Copacabana promenade wave (Burle Marx). Used ONLY at the hero edge and in The Experience.
export function WaveEdge({ className = '' }) {
  return (
    <svg className={`wave-edge ${className}`} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 40 C 120 0, 240 0, 360 40 S 600 80, 720 40 S 960 0, 1080 40 S 1320 80, 1440 40 V80 H0 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WavePattern({ className = '' }) {
  return (
    <svg className={`wave-pattern ${className}`} aria-hidden="true">
      <defs>
        <pattern id="copacabana" width="160" height="56" patternUnits="userSpaceOnUse">
          <path
            d="M0 14 C 20 0, 60 0, 80 14 S 140 28, 160 14 M0 42 C 20 28, 60 28, 80 42 S 140 56, 160 42"
            fill="none"
            stroke="currentColor"
            strokeWidth="9"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#copacabana)" />
    </svg>
  );
}
