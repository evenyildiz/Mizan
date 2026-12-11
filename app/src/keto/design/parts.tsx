// Keto'nun temel yapı taşları: butonlar, gruplanmış liste, tutar yazısı.
// Not: cam efekti ve yaylanma/dokunma animasyonları bir sonraki adımda
// bu parçaların üstüne eklenecek.

import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type ButtonKind = "filled" | "tinted" | "plain";

export function Button({
  kind = "filled",
  icon,
  children,
  onClick,
}: {
  kind?: ButtonKind;
  icon?: IconName;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button type="button" className={`keto-btn keto-btn-${kind}`} onClick={onClick}>
      {icon && <Icon name={icon} size={19} weight={1.9} />}
      <span>{children}</span>
    </button>
  );
}

/** Büyük, yuvarlak "ekle" butonu */
export function AddButton({ onClick, label = "Harcama ekle" }: { onClick?: () => void; label?: string }) {
  return (
    <button type="button" className="keto-add" onClick={onClick} aria-label={label}>
      <Icon name="plus" size={30} weight={2} />
    </button>
  );
}

/** Sadece ikonlu küçük yuvarlak buton */
export function IconButton({ icon, label, onClick }: { icon: IconName; label: string; onClick?: () => void }) {
  return (
    <button type="button" className="keto-icon-btn" onClick={onClick} aria-label={label}>
      <Icon name={icon} size={21} />
    </button>
  );
}

/** Ayarlar uygulamasındaki gibi gruplanmış liste */
export function Group({ title, footer, children }: { title?: string; footer?: string; children: ReactNode }) {
  return (
    <section className="keto-group">
      {title && <h3 className="keto-group-title">{title}</h3>}
      <div className="keto-group-body">{children}</div>
      {footer && <p className="keto-group-footer">{footer}</p>}
    </section>
  );
}

export function Row({
  icon,
  iconColor,
  title,
  detail,
  chevron,
}: {
  icon?: IconName;
  iconColor?: string;
  title: string;
  detail?: ReactNode;
  chevron?: boolean;
}) {
  return (
    <div className="keto-row">
      {icon && (
        <span className="keto-row-icon" style={{ background: iconColor ?? "var(--keto-accent)" }}>
          <Icon name={icon} size={18} weight={1.8} />
        </span>
      )}
      <span className="keto-row-title">{title}</span>
      {detail != null && <span className="keto-row-detail">{detail}</span>}
      {chevron && <Icon name="chevron" size={16} weight={2} className="keto-row-chevron" />}
    </div>
  );
}

const tl = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" });

/** Para tutarı: rakamlar alt alta hizalı. Büyük boyda kuruş küçük yazılır (Cüzdan gibi). */
export function Amount({ value, size = "md" }: { value: number; size?: "md" | "xl" }) {
  const text = tl.format(value);
  if (size !== "xl") return <span className="keto-amount">{text}</span>;
  const i = text.lastIndexOf(",");
  return (
    <span className="keto-amount keto-amount-xl">
      {text.slice(0, i)}
      <span className="keto-amount-cents">{text.slice(i)}</span>
    </span>
  );
}
