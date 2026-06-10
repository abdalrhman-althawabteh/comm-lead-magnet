/**
 * Leads Alchemy mark — a cloud (orange) cradling a chemistry flask (ink) with
 * bubbling orange liquid. Hand-built inline SVG: transparent, crisp, scalable.
 */
export function LogoMark({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* cloud outline */}
      <path
        d="M16 44a9 9 0 0 1-1.6-17.86A12 12 0 0 1 37.7 22.2 9.5 9.5 0 0 1 50 31.5 8.5 8.5 0 0 1 48 44H16Z"
        stroke="#f2622a"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* flask body */}
      <path
        d="M27 21h10v2l-1 1v6.5l6.4 11.1A3 3 0 0 1 45.8 46H18.2a3 3 0 0 1-2.6-4.5L22 30.5V24l-1-1v-2Z"
        fill="#ffffff"
        stroke="#17150f"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* liquid */}
      <path d="M21 39c3-1.4 5-1.4 7 0s4 1.4 7 0 5-1.4 7 0l1.8 3.1A2 2 0 0 1 42 45H20a2 2 0 0 1-1.7-3l2.7-3Z" fill="#f2622a" />
      {/* bubbles */}
      <circle cx="31" cy="37" r="1.6" fill="#ffffff" />
      <circle cx="32" cy="16.5" r="1.7" fill="#f2622a" />
      <circle cx="36" cy="13" r="1.3" fill="#f2622a" />
      <circle cx="29.5" cy="12" r="1" fill="#f2622a" />
    </svg>
  );
}

export function Logo({
  size = 34,
  className = "",
  textClassName = "",
}: {
  size?: number;
  className?: string;
  textClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark size={size} />
      <span className={`font-display text-xl font-800 tracking-tight ${textClassName}`}>
        Leads<span className="text-orange"> Alchemy</span>
      </span>
    </span>
  );
}
