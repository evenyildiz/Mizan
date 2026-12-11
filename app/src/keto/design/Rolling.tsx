// Kayan rakamlar: bir sayı değişince sadece değişen haneler, eski rakam yukarı
// çıkıp yenisi aşağıdan gelerek değişir (sayaç gibi). Diğer haneler yerinde kalır,
// yer değiştirenler yumuşakça kayar.

import { AnimatePresence, motion } from "motion/react";
import { springPress } from "./motion";

export function RollingText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`keto-rolling ${className ?? ""}`} aria-label={text}>
      <AnimatePresence initial={false} mode="popLayout">
        {[...text].map((ch, i) => (
          <motion.span
            key={`${i}-${ch}`}
            className="keto-rolling-ch"
            aria-hidden="true"
            layout="position"
            initial={{ y: "0.55em", opacity: 0, filter: "blur(2px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-0.55em", opacity: 0, filter: "blur(2px)" }}
            transition={springPress}
          >
            {ch}
          </motion.span>
        ))}
      </AnimatePresence>
    </span>
  );
}

const tl = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" });

/** Büyük para tutarı (kuruş cinsinden), kuruş kısmı küçük; değişince rakamlar kayar */
export function RollingAmount({ kurus }: { kurus: number }) {
  const text = tl.format(kurus / 100);
  const i = text.lastIndexOf(",");
  return (
    <span className="keto-amount keto-amount-xl">
      <RollingText text={text.slice(0, i)} />
      <span className="keto-amount-cents">
        <RollingText text={text.slice(i)} />
      </span>
    </span>
  );
}
