// mizan logosu: camsı yuvarlak işaret (mürdüm gövde, pirinç halka, rûmî yaprak, ölçü noktası).
// Asıl dosya: masaüstündeki "Mizan Kimlik/logo-cam.svg" (kopyası design/logo-cam.svg).
// Yanında Fraunces ile "mizan", altında slogan.
import logoUrl from "./logo-cam.svg";

export const BRAND = { name: "mizan", slogan: "Hesabın hülasası." };

/** Camsı işaret (tek başına) */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return <img className={className} src={logoUrl} width={size} height={size} alt="" draggable={false} />;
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
      {withMark && <LogoMark size={withSlogan ? 44 : Math.round(size * 1.35)} className="keto-wordmark-mark" />}
      <span className="keto-wordmark-text" aria-hidden="true">
        <span className="keto-wordmark-name" style={{ fontSize: size }}>
          {BRAND.name}
        </span>
        {withSlogan && <span className="keto-wordmark-slogan">{BRAND.slogan}</span>}
      </span>
    </span>
  );
}
