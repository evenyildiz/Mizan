// Geçmiş ekranı: üstte her ayın bir dikey sütun olduğu grafik (sütunun boyu o
// ayın toplamı), yana kaydırılarak eski aylara gidilir. Bir sütuna dokununca
// altında o ayın harcamaları gün gün listelenir. Harcamaya dokununca düzenleme,
// sola kaydırınca silme.

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Glass } from "../../design/Glass";
import { Amount, Row } from "../../design/parts";
import { RollingAmount, RollingText } from "../../design/Rolling";
import { SwipeRow } from "../../design/SwipeRow";
import { springFill, springMove, springPress } from "../../design/motion";
import { useExpenses } from "../../data/store";
import { dayHeading, formatKurus, formatKurusShort, todayISO } from "../../data/format";
import { MONTHS_SHORT, monthName, monthOf, shiftMonth, type MonthKey } from "../../data/summary";
import type { Expense } from "../../data/types";
import "./history.css";

/** Grafikte en az bu kadar ay görünsün (yeni başlayınca boş kalmasın) */
const MIN_MONTHS = 6;
const BAR_MAX = 120;

export function HistoryScreen({ onEdit, onDelete }: { onEdit: (e: Expense) => void; onDelete: (e: Expense) => void }) {
  const { expenses, categoryById } = useExpenses();
  const thisMonth = monthOf(todayISO());
  const [ym, setYm] = useState<MonthKey>(thisMonth);

  // Aylar: en eski harcamanın ayından bu aya kadar (en az 6 ay), her birinin toplamı
  const months = useMemo(() => {
    const totals = new Map<MonthKey, number>();
    let first = shiftMonth(thisMonth, -(MIN_MONTHS - 1));
    for (const e of expenses) {
      const m = monthOf(e.date);
      totals.set(m, (totals.get(m) ?? 0) + e.amount);
      if (m < first) first = m;
    }
    const list: { ym: MonthKey; total: number }[] = [];
    for (let m = first; m <= thisMonth; m = shiftMonth(m, 1)) list.push({ ym: m, total: totals.get(m) ?? 0 });
    return list;
  }, [expenses, thisMonth]);
  const max = Math.max(1, ...months.map((m) => m.total));

  // Seçili ayın harcamaları, gün gün (yeniden eskiye)
  const { days, total, count } = useMemo(() => {
    const list = expenses
      .filter((e) => e.date.startsWith(ym))
      .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
    const groups: { date: string; total: number; items: Expense[] }[] = [];
    for (const e of list) {
      const g = groups[groups.length - 1];
      if (g && g.date === e.date) {
        g.items.push(e);
        g.total += e.amount;
      } else groups.push({ date: e.date, total: e.amount, items: [e] });
    }
    return { days: groups, total: list.reduce((s, e) => s + e.amount, 0), count: list.length };
  }, [expenses, ym]);

  // Açılışta grafik en sağa (bu aya) kaysın
  const scroller = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);
  // Seçilen sütun görünür kalsın
  useEffect(() => {
    const el = scroller.current?.querySelector<HTMLElement>(`[data-month="${ym}"]`);
    el?.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
  }, [ym]);

  return (
    <motion.div
      className="hist"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={springMove}
    >
      <h1 className="hist-title">Geçmiş</h1>

      {/* Aylar: yan yana dikey sütunlar */}
      <Glass className="hist-chart keto-glass-card">
        <div ref={scroller} className="hist-cols" role="tablist" aria-label="Aylar">
          {months.map((m, i) => {
            const on = m.ym === ym;
            const [y, mo] = m.ym.split("-").map(Number);
            const showYear = mo === 1 || i === 0;
            return (
              <motion.button
                key={m.ym}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={`${monthName(m.ym)}: ${formatKurus(m.total)}`}
                data-month={m.ym}
                className={`hist-col ${on ? "on" : ""}`}
                onClick={() => setYm(m.ym)}
                whileTap={{ scale: 0.92 }}
                transition={springPress}
              >
                <span className="hist-col-amt">
                  <AnimatePresence>
                    {on && (
                      <motion.span
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={springMove}
                      >
                        {formatKurusShort(m.total)}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                <span className="hist-col-track" style={{ height: BAR_MAX }}>
                  <motion.i
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: Math.max(m.total ? 0.03 : 0.015, m.total / max) }}
                    transition={{ ...springFill, delay: 0.1 + Math.max(0, months.length - 1 - i) * 0.04 }}
                  />
                </span>
                <span className="hist-col-label">{MONTHS_SHORT[mo - 1]}</span>
                <span className="hist-col-year">{showYear ? y : " "}</span>
              </motion.button>
            );
          })}
        </div>
      </Glass>

      {/* Seçili ayın özeti */}
      <div className="hist-month">
        <div>
          <span className="hist-month-name">
            <RollingText text={monthName(ym, "")} />
          </span>
          <span className="hist-month-sub">
            <RollingText text={`${count} harcama`} />
          </span>
        </div>
        <RollingAmount kurus={total} />
      </div>

      {/* Gün gün liste */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={ym}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8, transition: { duration: 0.12 } }}
          transition={springMove}
        >
          {days.length === 0 && (
            <Glass className="home-list keto-glass-card">
              <div className="home-empty">
                <b>Bu ay harcama yok</b>
                <span>Başka bir aya dokunarak geçmişine bakabilirsin.</span>
              </div>
            </Glass>
          )}
          <AnimatePresence initial={false}>
            {days.map((d) => (
              <motion.section
                key={d.date}
                layout="position"
                className="hist-day"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={springMove}
              >
                <h3 className="hist-day-head">
                  <span>{dayHeading(d.date)}</span>
                  <span className="keto-amount">{formatKurus(d.total)}</span>
                </h3>
                <Glass className="home-list keto-glass-card">
                  <AnimatePresence initial={false}>
                    {d.items.map((e) => {
                      const c = categoryById(e.categoryId);
                      return (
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
                              emoji={c.emoji}
                              title={e.note || c.name}
                              subtitle={e.note ? c.name : undefined}
                              detail={<Amount value={e.amount / 100} />}
                              onClick={() => onEdit(e)}
                            />
                          </SwipeRow>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </Glass>
              </motion.section>
            ))}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
