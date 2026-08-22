import type { SVGProps } from "react";

export type IconKey =
  | "agent"
  | "chat"
  | "automation"
  | "knowledge"
  | "plug"
  | "analytics"
  | "discover"
  | "build"
  | "launch"
  | "support"
  | "commerce"
  | "ops"
  | "arrow"
  | "check"
  | "close"
  | "download"
  | "globe"
  | "instagram"
  | "youtube"
  | "quote"
  | "plus"
  | "minus"
  | "spark"
  | "target"
  | "calendar"
  | "list"
  | "users"
  | "copy";

const paths: Record<IconKey, React.ReactNode> = {
  // ---- Services ----
  agent: (
    <>
      <rect x="5" y="8" width="14" height="11" rx="3" />
      <path d="M12 3v3M9 13h.01M15 13h.01M9 8V6M15 8V6" />
      <path d="M5 13H3M21 13h-2" />
    </>
  ),
  chat: (
    <>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l.9-5.4A8 8 0 1 1 21 12Z" />
      <path d="M9 11h.01M12.5 11h.01M16 11h.01" />
    </>
  ),
  automation: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </>
  ),
  knowledge: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5Z" />
      <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5Z" />
      <path d="M9 7h6M9 10h4" />
    </>
  ),
  plug: (
    <>
      <path d="M9 3v5M15 3v5" />
      <path d="M7 8h10v3a5 5 0 0 1-10 0Z" />
      <path d="M12 16v5" />
    </>
  ),
  analytics: (
    <>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16v-3M12 16V8M16 16v-5M20 16v-7" />
    </>
  ),
  // ---- Steps ----
  discover: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  build: (
    <>
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L4 16.8 7.2 20l5.3-5.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.3-.4-.4-2.3Z" />
    </>
  ),
  launch: (
    <>
      <path d="M5 15c-1 2-1 4-1 4s2 0 4-1" />
      <path d="M9 15l-1-1c1-6 5-10 11-10 0 6-4 10-10 11l-1-1Z" />
      <circle cx="14.5" cy="9.5" r="1.5" />
    </>
  ),
  // ---- Cases ----
  support: (
    <>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
      <path d="M20 19a3 3 0 0 1-3 3h-2" />
    </>
  ),
  commerce: (
    <>
      <path d="M4 5h2l1.5 11.5A2 2 0 0 0 9.5 18h7a2 2 0 0 0 2-1.6L20 8H7" />
      <circle cx="10" cy="21" r="1" />
      <circle cx="17" cy="21" r="1" />
    </>
  ),
  ops: (
    <>
      <path d="M7 3h7l5 5v13a0 0 0 0 1 0 0H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </>
  ),
  // ---- UI ----
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="M5 12.5 10 17l9-10" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  download: (
    <>
      <path d="M12 3v12M7 11l5 5 5-5" />
      <path d="M5 19h14" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.8 2.6 2.8 15.4 0 18M12 3c-2.8 2.6-2.8 15.4 0 18" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <path d="M16.8 7.2h.01" />
    </>
  ),
  youtube: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="4" />
      <path d="M10.5 9.3v5.4l4.5-2.7-4.5-2.7Z" />
    </>
  ),
  quote: (
    <>
      <path d="M9 7H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v-2a3 3 0 0 0-3-3" transform="translate(0 1)" />
      <path d="M19 7h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v-2a3 3 0 0 0-3-3" transform="translate(0 1)" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  spark: <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />,

  // ---- Plan pages ----
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3.5v3M16 3.5v3" />
    </>
  ),
  list: (
    <>
      <path d="M9 7h11M9 12h11M9 17h11" />
      <path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01" />
    </>
  ),
  users: (
    <>
      <circle cx="9.5" cy="8" r="3.5" />
      <path d="M3 19.5a6.5 6.5 0 0 1 13 0" />
      <path d="M16.5 5.2a3.5 3.5 0 0 1 0 6.6M18 14.4a6.5 6.5 0 0 1 3 5.1" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11.5" height="11.5" rx="3" />
      <path d="M15 5.5A2.5 2.5 0 0 0 12.5 3h-6A3.5 3.5 0 0 0 3 6.5v6A2.5 2.5 0 0 0 5.5 15" />
    </>
  ),
};

export function Icon({
  name,
  size = 24,
  strokeWidth = 1.75,
  ...props
}: { name: IconKey; size?: number; strokeWidth?: number } & SVGProps<SVGSVGElement>) {
  // instagram dot wants to be filled-ish; handled via small circle in path
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

export function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-orange ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" width={16} height={16} fill="currentColor">
          <path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.2l1-5.8L3.5 9.2l5.9-.9L12 3Z" />
        </svg>
      ))}
    </span>
  );
}
