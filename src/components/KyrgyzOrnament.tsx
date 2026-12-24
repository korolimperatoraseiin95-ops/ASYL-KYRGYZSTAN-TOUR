export function TundukEmblem({
  className = 'w-6 h-6',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="2.1" />
      <circle cx="20" cy="20" r="12.5" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <path
        d="M9.5 14C14.5 18 25.5 22 30.5 26"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M12.5 10.5C17 16 23 24 27.5 29.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M27.5 10.5C23 16 17 24 12.5 29.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M30.5 14C25.5 18 14.5 22 9.5 26"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="20" cy="20" r="2.2" fill="currentColor" />
    </svg>
  );
}

/** Kochkor muyuz (ram's horn): a stem that splits into two inward curls. */
function RamHorn({transform, strokeWidth = 4.5}: {transform?: string; strokeWidth?: number}) {
  return (
    <g
      transform={transform}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M0 0V-15C0 -29 -17 -33 -19 -21C-20 -12 -9 -10 -9 -18" />
      <path d="M0 -15C0 -29 17 -33 19 -21C20 -12 9 -10 9 -18" />
    </g>
  );
}

/** Four-way ram's horn medallion, the central figure of a shyrdak carpet. */
export function ShyrdakMedallion({className = 'w-16 h-16'}: {className?: string}) {
  return (
    <svg viewBox="0 0 88 88" className={className} aria-hidden="true">
      {[0, 90, 180, 270].map((angle) => (
        <RamHorn
          key={angle}
          transform={`translate(44 44) rotate(${angle}) translate(0 -8)`}
        />
      ))}
      <path d="M44 37L51 44L44 51L37 44Z" fill="currentColor" />
    </svg>
  );
}

export function KyrgyzDivider({className = ''}: {className?: string}) {
  return (
    <div className={`flex items-center gap-5 ${className}`} aria-hidden="true">
      <div className="ornament-rule flex-1" />
      <ShyrdakMedallion className="w-16 h-16 shrink-0 text-ethno-crimson" />
      <div className="ornament-rule flex-1" />
    </div>
  );
}

export function ShyrdakBorderStrip({
  className = '',
  heightClass = 'h-10',
}: {
  className?: string;
  heightClass?: string;
}) {
  return (
    <div className={`shyrdak-band w-full ${heightClass} ${className}`} aria-hidden="true" />
  );
}

export function TumarStrip({className = ''}: {className?: string}) {
  return <div className={`tumar-band w-full ${className}`} aria-hidden="true" />;
}

export function EthnoCardCorners() {
  const corners = [
    'top-1.5 left-1.5',
    'top-1.5 right-1.5 rotate-90',
    'bottom-1.5 right-1.5 rotate-180',
    'bottom-1.5 left-1.5 -rotate-90',
  ];
  return (
    <>
      {corners.map((position) => (
        <svg
          key={position}
          viewBox="0 0 32 32"
          aria-hidden="true"
          className={`pointer-events-none absolute z-10 w-7 h-7 text-ethno-crimson ${position}`}
        >
          <path
            d="M2 30V2H30M2 2L11 11M11 11C11 20 20 23 20 17M11 11C20 11 23 20 17 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </>
  );
}
