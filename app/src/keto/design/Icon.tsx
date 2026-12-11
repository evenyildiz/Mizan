// İnce çizgili, SF Symbols tarzı ikonlar.
// Hepsi 24x24'lük bir alanda düz çizgi, tam daire ve daire parçalarından çiziliyor.

export type IconName =
  | "plus" | "food" | "transport" | "home" | "fun" | "other"
  | "gear" | "clock" | "chart" | "chevron" | "trash" | "export" | "moon" | "sun" | "auto" | "calendar" | "pencil" | "check" | "close" | "bars" | "ring" | "back" | "stack" | "import"
  | "info" | "lock" | "offline" | "phone" | "shield";

import type { ReactElement } from "react";

const PATHS: Record<IconName, ReactElement> = {
  plus: <path d="M12 5v14M5 12h14" />,
  food: (
    <>
      <path d="M7 3v7a2 2 0 0 0 4 0V3M9 3v18" />
      <path d="M17 21V3c-2 1.5-3 4-3 7s1 4 3 4" />
    </>
  ),
  transport: (
    <>
      <rect x="5" y="3.5" width="14" height="14" rx="3.5" />
      <path d="M5 11h14M8 17.5V20M16 17.5V20" />
      <circle cx="8.5" cy="14.3" r=".6" fill="currentColor" />
      <circle cx="15.5" cy="14.3" r=".6" fill="currentColor" />
    </>
  ),
  home: (
    <>
      <path d="M3.5 11 12 4l8.5 7" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  fun: (
    <>
      <path d="M4 7.5a1.5 1.5 0 0 1 1.5-1.5h13A1.5 1.5 0 0 1 20 7.5v2a2.5 2.5 0 0 0 0 5v2a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5v-2a2.5 2.5 0 0 0 0-5Z" />
      <path d="M14.5 6v12" strokeDasharray="1.6 2" />
    </>
  ),
  other: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="8" cy="12" r=".7" fill="currentColor" />
      <circle cx="12" cy="12" r=".7" fill="currentColor" />
      <circle cx="16" cy="12" r=".7" fill="currentColor" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  chart: <path d="M5 20V12M10 20V6M15 20v-9M20 20V9" />,
  moon: <path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </>
  ),
  auto: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" />
    </>
  ),
  chevron: <path d="m9.5 6 6 6-6 6" />,
  back: <path d="m14.5 6-6 6 6 6" />,
  import: (
    <>
      <path d="M12 3.5V14M7.5 9.5 12 14l4.5-4.5" />
      <path d="M5.5 13.5v6.5h13v-6.5" />
    </>
  ),
  stack: (
    <>
      <rect x="8" y="3.5" width="8" height="17" rx="2.5" />
      <path d="M8 9.5h8M8 14h8" />
    </>
  ),
  bars: <path d="M4.5 7h11M4.5 12h15M4.5 17h7" />,
  ring: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 2.5v4M20.2 16.75l-3.45-2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  pencil: <path d="M14.5 5.5l4 4M4 20l1-5L15.5 4.5a2.1 2.1 0 0 1 3 0l1 1a2.1 2.1 0 0 1 0 3L9 19Z" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  trash: (
    <>
      <path d="M4.5 6.5h15M9.5 6.5V4.5h5v2M6.5 6.5l1 13h9l1-13" />
    </>
  ),
  export: (
    <>
      <path d="M12 3.5V15M7.5 8 12 3.5 16.5 8" />
      <path d="M7 11H5.5v9h13v-9H17" />
    </>
  ),  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5M12 7.6v.1" />
    </>
  ),
  lock: (
    <>
      <path d="M6 10.5h12v9H6z" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </>
  ),
  offline: (
    <>
      <path d="M4 4l16 16" />
      <path d="M8.5 8.6A7.5 7.5 0 0 0 4.2 10.7M15.6 10.2a7.5 7.5 0 0 1 4.2 2.1M7.3 13.9a5 5 0 0 1 4-1.4M12 18h.01" />
    </>
  ),
  phone: (
    <>
      <path d="M7.5 3.5h9v17h-9z" />
      <path d="M11 17.5h2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 19 6v5.5c0 4.2-3 7.5-7 9-4-1.5-7-4.8-7-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

export function Icon({
  name,
  size = 22,
  weight = 1.6,
  className,
}: {
  name: IconName;
  size?: number;
  weight?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
