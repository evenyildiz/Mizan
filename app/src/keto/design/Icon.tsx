// İnce çizgili, SF Symbols tarzı ikonlar.
// Hepsi 24x24'lük bir alanda düz çizgi, tam daire ve daire parçalarından çiziliyor.

export type IconName =
  | "plus" | "food" | "transport" | "home" | "fun" | "other"
  | "gear" | "clock" | "chart" | "chevron" | "trash" | "export";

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
  chevron: <path d="m9.5 6 6 6-6 6" />,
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
