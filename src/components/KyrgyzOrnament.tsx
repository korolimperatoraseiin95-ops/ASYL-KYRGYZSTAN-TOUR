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

export function KyrgyzDivider({className = ''}: {className?: string}) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="ornament-rule flex-1" />
      <svg
        width="68"
        height="22"
        viewBox="0 0 68 22"
        fill="none"
        className="shrink-0"
      >
        {/* Center shyrdak diamond */}
        <path
          d="M34 2L42 11L34 20L26 11L34 2Z"
          stroke="#C59B3B"
          strokeWidth="1.3"
          fill="#F7EED6"
          fillOpacity="0.6"
        />
        <path
          d="M34 6.5L38 11L34 15.5L30 11L34 6.5Z"
          fill="#8F3228"
          fillOpacity="0.82"
        />
        <circle cx="34" cy="11" r="1.4" fill="#FBF8F1" />
        {/* Left ram-horn (kochkor muyuz) scroll */}
        <path
          d="M24 11H18C14.5 11 13 6.5 9.5 6.5C6.5 6.5 5 8.5 5 11C5 13.5 6.5 15.5 9.5 15.5C13 15.5 14.5 11 18 11"
          stroke="#0F2942"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        <circle cx="9.5" cy="11" r="1.3" fill="#C59B3B" />
        {/* Right ram-horn (kochkor muyuz) scroll */}
        <path
          d="M44 11H50C53.5 11 55 6.5 58.5 6.5C61.5 6.5 63 8.5 63 11C63 13.5 61.5 15.5 58.5 15.5C55 15.5 53.5 11 50 11"
          stroke="#0F2942"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        <circle cx="58.5" cy="11" r="1.3" fill="#C59B3B" />
      </svg>
      <div className="ornament-rule flex-1" />
    </div>
  );
}

export function ShyrdakBorderStrip({
  className = '',
  heightClass = 'h-3.5',
}: {
  className?: string;
  heightClass?: string;
}) {
  return (
    <div
      className={`w-full ${heightClass} overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <pattern
            id="asyl-shyrdak-woven"
            width="56"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <rect width="56" height="16" fill="#0F2942" />
            {/* Gold outer zigzag */}
            <path
              d="M0 8L14 1.5L28 8L42 14.5L56 8"
              fill="none"
              stroke="#DFB95E"
              strokeWidth="1.35"
            />
            {/* Sky blue counter-zigzag */}
            <path
              d="M0 8L14 14.5L28 8L42 1.5L56 8"
              fill="none"
              stroke="#4A90B8"
              strokeWidth="1.1"
              strokeOpacity="0.85"
            />
            {/* Crimson center lozenge */}
            <path
              d="M28 4.2L32.8 8L28 11.8L23.2 8L28 4.2Z"
              fill="#8F3228"
            />
            <circle cx="28" cy="8" r="1.15" fill="#FBF8F1" />
            <circle cx="0" cy="8" r="1.3" fill="#DFB95E" />
            <circle cx="56" cy="8" r="1.3" fill="#DFB95E" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#asyl-shyrdak-woven)" />
      </svg>
    </div>
  );
}

export function EthnoCardCorners() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 start-2 w-4 h-4 border-t-[1.5px] border-s-[1.5px] border-gold-500/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 end-2 w-4 h-4 border-t-[1.5px] border-e-[1.5px] border-gold-500/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 start-2 w-4 h-4 border-b-[1.5px] border-s-[1.5px] border-gold-500/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 end-2 w-4 h-4 border-b-[1.5px] border-e-[1.5px] border-gold-500/70"
      />
    </>
  );
}
