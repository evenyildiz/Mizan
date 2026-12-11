// Keto'nun temel yapı taşları: butonlar, gruplanmış liste, tutar yazısı.
// Her basılabilir parça basınca içeri çöker ve bırakınca yaylanarak geri gelir;
// cam olanlar ise hafifçe büyüyüp parlar.

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Icon, type IconName } from "./Icon";
import { useGlow } from "./Glass";
import { Emoji } from "./Emoji";
import { glassPress, pressIn, springPress } from "./motion";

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
    <motion.button
      type="button"
      className={`keto-btn keto-btn-${kind}`}
      onClick={onClick}
      whileTap={pressIn}
      transition={springPress}
    >
      {icon && <Icon name={icon} size={19} weight={1.9} />}
      <span>{children}</span>
    </motion.button>
  );
}

/** Büyük, yuvarlak "ekle" butonu: vurgu renginde cam */
export function AddButton({ onClick, label = "Harcama ekle" }: { onClick?: () => void; label?: string }) {
  const glow = useGlow<HTMLButtonElement>(false);
  return (
    <motion.button
      {...glow}
      type="button"
      className="keto-add keto-glass keto-glass-accent"
      data-interactive
      onClick={onClick}
      aria-label={label}
      whileTap={glassPress}
      transition={springPress}
    >
      <Icon name="plus" size={30} weight={2} />
    </motion.button>
  );
}

/** Sadece ikonlu küçük yuvarlak cam buton */
export function IconButton({ icon, label, onClick }: { icon: IconName; label: string; onClick?: () => void }) {
  const glow = useGlow<HTMLButtonElement>();
  return (
    <motion.button
      {...glow}
      type="button"
      className="keto-icon-btn keto-glass"
      data-interactive
      onClick={onClick}
      aria-label={label}
      whileTap={glassPress}
      transition={springPress}
    >
      <Icon name={icon} size={21} />
    </motion.button>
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
  emoji,
  iconColor,
  title,
  subtitle,
  detail,
  chevron,
  onClick,
}: {
  onClick?: () => void;
  icon?: IconName;
  emoji?: string;
  iconColor?: string;
  title: string;
  subtitle?: string;
  detail?: ReactNode;
  chevron?: boolean;
}) {
  return (
    <motion.div
      className="keto-row"
      whileTap={{ scale: 0.985 }}
      transition={springPress}
      onClick={onClick}
      {...(onClick
        ? { role: "button", tabIndex: 0, onKeyDown: (e: { key: string }) => e.key === "Enter" && onClick() }
        : {})}
    >
      {emoji && <Emoji char={emoji} size={30} className="keto-row-emoji" />}
      {icon && !emoji && (
        <span className="keto-row-icon" style={{ background: iconColor ?? "var(--keto-accent)" }}>
          <Icon name={icon} size={18} weight={1.8} />
        </span>
      )}
      <span className="keto-row-title">
        {title}
        {subtitle && <small>{subtitle}</small>}
      </span>
      {detail != null && <span className="keto-row-detail">{detail}</span>}
      {chevron && <Icon name="chevron" size={16} weight={2} className="keto-row-chevron" />}
    </motion.div>
  );
}

const tl = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" });
export const formatTL = (v: number) => tl.format(v);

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
