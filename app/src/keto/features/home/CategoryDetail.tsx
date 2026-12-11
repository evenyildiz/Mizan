// Kategori detayı: listedeki kategori satırı büyüyerek tam ekrana dönüşür
// (aynı nesne genişliyormuş gibi), kapanırken yine o satıra geri küçülür.
// İçinde o kategorinin seçili aydaki harcamaları; birine dokununca düzenleme açılır.

import { useEffect, useRef } from "react";
import { AnimatePresence, animate, motion, useMotionValue, usePresence, useTransform, type MotionStyle } from "motion/react";
import { Glass } from "../../design/Glass";
import { Emoji } from "../../design/Emoji";
import { Amount, IconButton, Row } from "../../design/parts";
import { SwipeRow } from "../../design/SwipeRow";
import { RollingAmount, RollingText } from "../../design/Rolling";
import { springMove, springSheet } from "../../design/motion";
import { dateLabel } from "../../data/format";
import { monthName, percentLabel, type MonthSummary } from "../../data/summary";
import type { Expense } from "../../data/types";

/** Ekrandaki bir dikdörtgen (detay buradan büyür / buraya küçülür) */
export type Box = { top: number; left: number; right: number; bottom: number };

/** Bir kategori satırının ekrandaki yeri; bulunamazsa ekranın ortası */
export function rowBox(categoryId: string): Box {
  const el = document.querySelector(`[data-cat-row="${CSS.escape(categoryId)}"]`);
  if (el) {
    const r = el.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) return { top: r.top, left: r.left, right: r.right, bottom: r.bottom };
  }
  const cy = innerHeight / 2;
  return { top: cy - 30, bottom: cy + 30, left: 24, right: innerWidth - 24 };
}

/** Panelin görünen kısmı: t=0 iken satır kadar, t=1 iken tam ekran */
function clipAt(b: Box, t: number) {
  const k = 1 - t;
  return `inset(${b.top * k}px ${(innerWidth - b.right) * k}px ${(innerHeight - b.bottom) * k}px ${b.left * k}px round ${Math.max(0, 18 * k)}px)`;
}

export function CategoryDetail({
  categoryId,
  box,
  summary,
  onClose,
  onEdit,
  onDelete,
}: {
  categoryId: string | null;
  /** açılış/kapanış dikdörtgeni */
  box: Box;
  summary: MonthSummary;
  onClose: () => void;
  onEdit: (e: Expense) => void;
  onDelete: (e: Expense) => void;
}) {
  return (
    <AnimatePresence>
      {categoryId && (
        <Panel key={categoryId} categoryId={categoryId} box={box} summary={summary} onClose={onClose} onEdit={onEdit} onDelete={onDelete} />
      )}
    </AnimatePresence>
  );
}

function Panel({
  categoryId,
  box,
  summary,
  onClose,
  onEdit,
  onDelete,
}: {
  categoryId: string;
  box: Box;
  summary: MonthSummary;
  onClose: () => void;
  onEdit: (e: Expense) => void;
  onDelete: (e: Expense) => void;
}) {
  const share = summary.shares.find((s) => s.category.id === categoryId);

  // Büyüme / küçülme: 0 (satır) → 1 (tam ekran). Kapanırken satırın o anki yerine küçülür.
  const boxRef = useRef(box);
  boxRef.current = box;
  const t = useMotionValue(0);
  const clipPath = useTransform(t, (v) => clipAt(boxRef.current, v));
  const [isPresent, safeToRemove] = usePresence();
  useEffect(() => {
    const c = isPresent ? animate(t, 1, springSheet) : animate(t, 0, { ...springSheet, onComplete: safeToRemove });
    return () => c.stop();
  }, [isPresent, safeToRemove, t]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!share) return null;
  const { category } = share;
  const list = summary.expenses
    .filter((e) => e.categoryId === categoryId)
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));

  return (
    <motion.div
      className="home-detail"
      role="dialog"
      aria-modal="true"
      aria-label={`${category.name} harcamaları`}
      style={{ clipPath, "--cat": category.color } as MotionStyle}
    >
      <motion.div
        className="home-detail-in"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0, transition: { ...springMove, delay: 0.08 } }}
        exit={{ opacity: 0, transition: { duration: 0.12 } }}
      >
        <div className="home-detail-bar">
          <IconButton icon="back" label="Geri" onClick={onClose} />
        </div>

        <div className="home-detail-hero">
          <Emoji char={category.emoji} size={64} />
          <h1>{category.name}</h1>
          <span className="home-detail-cap">
            {monthName(summary.ym)}
            {summary.isCurrent ? " · bu ay" : ""}
          </span>
          <RollingAmount kurus={share.amount} />
          <span className="home-detail-sub">
            <RollingText text={`${percentLabel(share.share)} · ${share.count} harcama`} />
          </span>
        </div>

        <h2 className="home-sec">Harcamalar</h2>
        <Glass className="home-list keto-glass-card">
          {list.length === 0 && (
            <div className="home-empty">
              <b>Bu ay harcama yok</b>
              <span>{category.name} kategorisinde bu ay bir şey harcanmamış.</span>
            </div>
          )}
          <AnimatePresence initial={false}>
            {list.map((e) => (
              <motion.div
                key={e.id}
                layout
                className="home-row-wrap"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={springMove}
              >
                <SwipeRow onDelete={() => onDelete(e)}>
                  <Row
                    emoji={category.emoji}
                    title={e.note || category.name}
                    subtitle={dateLabel(e.date)}
                    detail={<Amount value={e.amount / 100} />}
                    onClick={() => onEdit(e)}
                  />
                </SwipeRow>
              </motion.div>
            ))}
          </AnimatePresence>
        </Glass>
      </motion.div>
    </motion.div>
  );
}
