// mizan logosu: "Kemer & Nokta".
// Mürdüm kare içinde iki kemer (m harfi) ve üstünde pirinç bir ölçü noktası.
// Yanında Fraunces ile "mizan", altında slogan.

export const BRAND = { name: "mizan", slogan: "Hesabın hülasası." };

/** Kemer & Nokta işareti (tek başına) */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="29" height="29" rx="9.5" fill="#4A253D" stroke="#D9B382" strokeOpacity="0.4" strokeWidth="1" />
      <rect x="14.6" y="7.2" width="2.8" height="2.8" rx="0.4" transform="rotate(45 16 8.6)" fill="#D9B382" />
      <path
        d="M9 21.8V15C9 12.6 10.6 11.2 12.5 11.2C14.4 11.2 16 12.6 16 15V21.8"
        stroke="#FDF4F8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
      />
      <path
        d="M16 15C16 12.6 17.6 11.2 19.5 11.2C21.4 11.2 23 12.6 23 15V21.8"
        stroke="#FDF4F8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  );
}

/** Yazı logo: küçük harf "mizan". withMark: yanında işaret; withSlogan: altında slogan */
export function Wordmark({
  size = 28,
  withMark = false,
  withSlogan = false,
}: {
  size?: number;
  withMark?: boolean;
  withSlogan?: boolean;
}) {
  return (
    <span className="keto-wordmark" aria-label={withSlogan ? `${BRAND.name}, ${BRAND.slogan}` : BRAND.name}>
      {withMark && <LogoMark size={withSlogan ? 36 : Math.round(size * 1.15)} className="keto-wordmark-mark" />}
      <span className="keto-wordmark-text" aria-hidden="true">
        <span className="keto-wordmark-name" style={{ fontSize: size }}>
          {BRAND.name}
        </span>
        {withSlogan && <span className="keto-wordmark-slogan">{BRAND.slogan}</span>}
      </span>
    </span>
  );
}
