// Inline SVG flags (never emoji). Rendered as small rounded circles.
export function FlagIE({ size = 18 }) {
  return (
    <svg className="flag" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <clipPath id="flag-ie-clip">
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-ie-clip)">
        <rect width="8" height="24" fill="#169B62" />
        <rect x="8" width="8" height="24" fill="#FFFFFF" />
        <rect x="16" width="8" height="24" fill="#FF883E" />
      </g>
    </svg>
  );
}

export function FlagBR({ size = 18 }) {
  return (
    <svg className="flag" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <clipPath id="flag-br-clip">
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-br-clip)">
        <rect width="24" height="24" fill="#009C3B" />
        <path d="M12 3.6L22.2 12 12 20.4 1.8 12z" fill="#FFDF00" />
        <circle cx="12" cy="12" r="4.6" fill="#002776" />
        <path d="M7.6 11.1c3-.7 6.2-.3 8.8 1.2" stroke="#FFFFFF" strokeWidth="0.9" fill="none" />
      </g>
    </svg>
  );
}
