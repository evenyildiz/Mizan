// Kategori dağılımı: iki görünüm.
//  - Çubuk (Ekran Süresi gibi): en çok harcanan en üstte, çubuklar soldan sağa dolar.
//  - Halka: ortada toplam, etrafında kategori dilimleri sırayla dolar.
// Görünüm, başlığın yanındaki yazısız düğmeyle değişir ve cihazda hatırlanır.
// Bir kategoriye (veya halkadaki dilimine) dokununca o kategorinin detayı açılır.

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Glass } from "../../design/Glass";
import { Icon, type IconName } from "../../design/Icon";
import { Emoji } from "../../design/Emoji";
import { Amount } from "../../design/parts";
import { RollingText } from "../../design/Rolling";
import { springFill, springMove, springPress } from "../../design/motion";
import { formatKurus } from "../../data/format";
import { percentLabel, type MonthSummary } from "../../data/summary";

export type ChartMode = "bars" | "ring";

const MODE_KEY = "keto:grafik";
export function loadChartMode(): ChartMode {
  try {
    return localStorage.getItem(MODE_KEY) === "ring" ? "ring" : "bars";
  } catch {
    return "bars";
  }
}
export function saveChartMode(m: ChartMode) {
  try {
    localStorage.setItem(MODE_KEY, m);
  } catch {
    /* önemli değil */
  }
}

const MODES: { id: ChartMode; icon: IconName; label: string }[] = [
  { id: "bars", icon: "bars", label: "Çubuk görünümü" },
  { id: "ring", icon: "ring", label: "Halka görünümü" },
];

/** Yazısız, iki ikonlu küçük cam düğme; seçili olanın altında yumuşakça kayan bir hap */
export function ChartToggle({ mode, onChange }: { mode: ChartMode; onChange: (m: ChartMode) => void }) {
  return (
    <Glass className="home-toggle" role="radiogroup" aria-label="Grafik görünümü">
      {MODES.map((m) => (
        <motion.button
          key={m.id}
          type="button"
          role="radio"
          aria-checked={mode === m.id}
          aria-label={m.label}
          className={`home-toggle-btn ${mode === m.id ? "on" : ""}`}
          onClick={() => onChange(m.id)}
          whileTap={{ scale: 0.86 }}
          transition={springPress}
        >
          {mode === m.id && <motion.span layoutId="home-toggle-pill" className="home-toggle-pill" transition={springMove} />}
          <Icon name={m.icon} size={17} weight={mode === m.id ? 2.1 : 1.7} />
        </motion.button>
      ))}
    </Glass>
  );
}

/** İçerik boyu değişince kart sıçramasın, yaylanarak uzayıp kısalsın */
function useAutoHeight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [h, setH] = useState<number | "auto">("auto");
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, height: h };
}

export function CategoryChart({
  summary,
  mode,
  onOpen,
}: {
  summary: MonthSummary;
  mode: ChartMode;
  onOpen: (categoryId: string) => void;
}) {
  const { ref, height } = useAutoHeight<HTMLDivElement>();
  // ilk açılışta yükseklik animasyonu olmasın
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <Glass
      className="home-card home-chart keto-glass-card"
      animate={{ height }}
      transition={ready ? springMove : { duration: 0 }}
    >
      <div ref={ref} className="home-chart-in">
        <AnimatePresence initial={false} mode="popLayout">
          {mode === "ring" && (
            <motion.div
              key="ring"
              className="home-ring-wrap"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={springMove}
            >
              <Ring summary={summary} onOpen={onOpen} />
            </motion.div>
          )}
        </AnimatePresence>

        {summary.shares.map((s, i) => (
          <motion.div
            key={s.category.id}
            layout="position"
            transition={springMove}
            data-cat-row={s.category.id}
            className={`home-cat ${s.amount ? "" : "is-zero"}`}
            role="button"
            tabIndex={0}
            onClick={() => onOpen(s.category.id)}
            onKeyDown={(e) => e.key === "Enter" && onOpen(s.category.id)}
            whileTap={{ scale: 0.97 }}
          >
            <Emoji char={s.category.emoji} size={30} className="keto-row-emoji" />
            <div className="home-cat-main">
              <div className="home-cat-line">
                <span className="home-cat-name">
                  <motion.i
                    className="home-cat-dot"
                    style={{ background: s.category.color }}
                    animate={{ scale: mode === "ring" ? 1 : 0, width: mode === "ring" ? 8 : 0, marginRight: mode === "ring" ? 7 : 0 }}
                    transition={springMove}
                  />
                  {s.category.name}
                </span>
                <span className="home-cat-num">
                  <small>
                    <RollingText text={percentLabel(s.share)} />
                  </small>
                  <Amount value={s.amount / 100} />
                </span>
              </div>
              <motion.div
                className="home-cat-track"
                initial={false}
                animate={mode === "bars" ? { height: 6, opacity: 1, marginTop: 0 } : { height: 0, opacity: 0, marginTop: -7 }}
                transition={springMove}
              >
                <motion.i
                  style={{ background: s.category.color }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: mode === "bars" ? s.amount / summary.max : 0 }}
                  transition={{ ...springFill, delay: mode === "bars" ? 0.2 + i * 0.05 : 0 }}
                />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </Glass>
  );
}

// Halka ölçüleri (SVG içinde)
const SIZE = 200;
const C = SIZE / 2;
const R = 80;
const STROKE = 20;

function Ring({ summary, onOpen }: { summary: MonthSummary; onOpen: (id: string) => void }) {
  const parts = summary.shares.filter((s) => s.amount > 0);
  // dilimler arasında ince boşluk (tek dilimse boşluk yok)
  const gap = parts.length > 1 ? 0.009 : 0;
  let acc = 0;
  const arcs = parts.map((s) => {
    const start = acc;
    acc += s.share;
    return { s, start, len: Math.max(0.002, s.share - gap) };
  });

  return (
    <div className="home-ring">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width={SIZE} height={SIZE} aria-hidden="true">
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--keto-fill)" strokeWidth={STROKE} />
        {arcs.map(({ s, start, len }, i) => (
          <motion.g
            key={s.category.id}
            initial={false}
            animate={{ rotate: -90 + (start + gap / 2) * 360 }}
            transition={springMove}
            style={{ originX: "50%", originY: "50%" }}
          >
            <motion.circle
              cx={C}
              cy={C}
              r={R}
              fill="none"
              stroke={s.category.color}
              strokeWidth={STROKE}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: len }}
              transition={{ ...springFill, delay: 0.1 + i * 0.07 }}
              onClick={() => onOpen(s.category.id)}
              className="home-ring-seg"
            />
          </motion.g>
        ))}
      </svg>
      <div className="home-ring-mid">
        <span>Toplam</span>
        <b>
          <RollingText text={formatKurus(summary.total)} />
        </b>
        <span>
          <RollingText text={`${summary.count} harcama`} />
        </span>
      </div>
    </div>
  );
}
