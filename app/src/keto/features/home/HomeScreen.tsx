// Ana ekran: seçili ayın toplamı, kategorilere göre dağılım ve son harcamalar.
// Ay kartındaki oklarla (veya kartı yana kaydırarak) önceki aylara bakılır.
// Alttaki cam menüden sekmeler, + ile harcama ekleme; listedeki harcamaya
// dokununca düzenleme; kategoriye dokununca o kategorinin detayı.

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Backdrop, Glass } from "../../design/Glass";
import { Icon, type IconName } from "../../design/Icon";
import { Wordmark } from "../../design/Logo";
import { AddButton, Amount, IconButton, Row } from "../../design/parts";
import { RollingAmount, RollingText } from "../../design/Rolling";
import { springFill, springMove, springPress, springSheet } from "../../design/motion";
import { monthName, monthOf, shiftMonth, summarizeMonth } from "../../data/summary";
import { ExpensesProvider, useExpenses } from "../../data/store";
import { dateLabel, formatKurus, todayISO } from "../../data/format";
import type { Expense } from "../../data/types";
import { AddExpenseSheet } from "../add/AddExpenseSheet";
import { HistoryScreen } from "../history/HistoryScreen";
import { SwipeRow } from "../../design/SwipeRow";
import { Toast, type ToastData } from "../../design/Toast";
import { CategoryChart, ChartToggle, loadChartMode, saveChartMode, type ChartMode } from "./CategoryChart";
import { CategoryDetail, rowBox, type Box } from "./CategoryDetail";
import "./home.css";

type Theme = "auto" | "light" | "dark";
const THEME_NEXT: Record<Theme, Theme> = { auto: "light", light: "dark", dark: "auto" };
const THEME_ICON: Record<Theme, IconName> = { auto: "auto", light: "sun", dark: "moon" };
const THEME_NAME: Record<Theme, string> = { auto: "Otomatik", light: "Açık", dark: "Koyu" };

const THEME_KEY = "keto:tema";
function loadTheme(): Theme {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === "light" || t === "dark" ? t : "auto";
  } catch {
    return "auto";
  }
}
function saveTheme(t: Theme) {
  try {
    localStorage.setItem(THEME_KEY, t);
  } catch {
    /* önemli değil */
  }
}

const TABS: { id: string; label: string; icon: IconName }[] = [
  { id: "ozet", label: "Özet", icon: "chart" },
  { id: "gecmis", label: "Geçmiş", icon: "clock" },
  { id: "ayarlar", label: "Ayarlar", icon: "gear" },
];

export function HomeScreen() {
  return (
    <ExpensesProvider>
      <Home />
    </ExpensesProvider>
  );
}

function Home() {
  const { expenses, categories, categoryById, storageIssue, removeExpense, restoreExpense } = useExpenses();
  // Silme hemen olur; birkaç saniye "Geri al" çıkar
  const [toast, setToast] = useState<ToastData | null>(null);
  const hideToast = useCallback(() => setToast(null), []);
  const deleteExpense = (e: Expense) => {
    removeExpense(e.id);
    setToast({ id: e.id, text: "Harcama silindi", action: { label: "Geri al", run: () => restoreExpense(e) } });
  };
  const openEdit = (e: Expense) => {
    setEditing(e);
    setSheet(true);
  };
  const [chartMode, setChartMode] = useState<ChartMode>(loadChartMode);
  useEffect(() => saveChartMode(chartMode), [chartMode]);
  // açık kategori detayı ve büyüdüğü/küçüleceği yer
  const [detail, setDetail] = useState<string | null>(null);
  const [detailBox, setDetailBox] = useState<Box>({ top: 0, left: 0, right: 0, bottom: 0 });
  const openDetail = (id: string) => {
    setDetailBox(rowBox(id));
    setDetail(id);
  };
  // kapanırken önce satırın şimdiki yerini panele bildir, sonra kapat (panel oraya küçülür)
  const closeDetail = useCallback(() => {
    if (!detail) return;
    setDetailBox(rowBox(detail));
    requestAnimationFrame(() => setDetail(null));
  }, [detail]);
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>(loadTheme);
  useEffect(() => saveTheme(theme), [theme]);
  const [tab, setTab] = useState("ozet");
  const [sheet, setSheet] = useState(false);
  // düzenlenen harcama (panel kapanma animasyonu bitene kadar tutulur)
  const [editing, setEditing] = useState<Expense | null>(null);

  // Kaydırınca büyük başlık küçülüp üstteki cama yerleşir
  const { scrollY } = useScroll();
  const bigOpacity = useTransform(scrollY, [0, 50], [1, 0]);
  const bigScale = useTransform(scrollY, [-80, 0, 60], [1.08, 1, 0.92]);
  const barOpacity = useTransform(scrollY, [30, 70], [0, 1]);

  // Hangi aya bakıyoruz: varsayılan bu ay. En eski harcamanın ayına kadar geri gidilebilir.
  const thisMonth = monthOf(todayISO());
  const [ym, setYm] = useState(thisMonth);
  const firstMonth = useMemo(
    () => expenses.reduce((m, e) => (monthOf(e.date) < m ? monthOf(e.date) : m), thisMonth),
    [expenses, thisMonth],
  );
  const canPrev = ym > firstMonth;
  const canNext = ym < thisMonth;
  const goMonth = (delta: number) => {
    if (delta < 0 ? !canPrev : !canNext) return;
    setYm((m) => shiftMonth(m, delta));
  };

  // Seçili ayın özeti: toplam, harcama sayısı, kategorilere göre dağılım
  const month = useMemo(() => summarizeMonth(expenses, categories, ym), [expenses, categories, ym]);

  const recent = useMemo(
    () =>
      [...expenses]
        .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
        .slice(0, 10),
    [expenses],
  );

  return (
    <div
      className="keto-root home"
      data-theme={theme === "auto" ? undefined : theme}
    >
      <Backdrop />

      {/* Üst cam başlık: kaydırınca belirir */}
      <Glass className="home-top" style={{ opacity: barOpacity }}>
        <Wordmark size={19} withMark />
      </Glass>

      <motion.div
        className="home-page"
        animate={sheet ? { scale: 0.94, borderRadius: 28, y: 10 } : { scale: 1, borderRadius: 0, y: 0 }}
        transition={springSheet}
      >
        <div className="home-head">
          <motion.div style={{ opacity: bigOpacity, scale: bigScale, originX: 0 }}>
            <Wordmark size={34} withMark />
          </motion.div>
          <div className="home-theme">
            <IconButton
              icon={THEME_ICON[theme]}
              label={`Tema: ${THEME_NAME[theme]}`}
              onClick={() => setTheme((t) => THEME_NEXT[t])}
            />
          </div>
        </div>

        {tab === "gecmis" ? (
          <HistoryScreen onEdit={openEdit} onDelete={deleteExpense} />
        ) : tab !== "ozet" ? (
          <ComingSoon key={tab} tab={TABS.find((t) => t.id === tab)!} />
        ) : (
        <>
        {storageIssue && (
          <div className="home-warn" role="alert">
            {storageIssue === "corrupt"
              ? "Önceki kayıt okunamadı. Eski hali cihazda ayrıca saklandı, kaybolmadı. Lütfen bana haber ver."
              : "Son değişiklik cihaza kaydedilemedi (yer kalmamış olabilir). Uygulamayı kapatmadan önce bana haber ver."}
          </div>
        )}

        {/* Ay kartı: oklarla veya yana kaydırarak önceki aylar */}
        <Glass
          className="home-hero"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={springMove}
          whileTap={{ scale: 0.98 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.16}
          onDragEnd={(_, info) => {
            if (info.offset.x > 60) goMonth(-1);
            else if (info.offset.x < -60) goMonth(1);
          }}
        >
          <div className="home-hero-top">
            <span className="home-hero-cap">
              <RollingText text={`${monthName(ym)}${month.isCurrent ? " · bu ay" : ""}`} />
            </span>
            <span className="home-hero-nav">
              <MonthArrow dir={-1} disabled={!canPrev} onClick={() => goMonth(-1)} />
              <MonthArrow dir={1} disabled={!canNext} onClick={() => goMonth(1)} />
            </span>
          </div>
          <RollingAmount kurus={month.total} />
          <span className="home-hero-sub">
            <RollingText text={`${month.count} harcama · günde ortalama ${formatKurus(month.avg)}`} />
          </span>
          <div className="home-hero-bar">
            {month.total === 0 && <span className="home-hero-bar-empty" />}
            {month.total > 0 && month.shares.map((s, i) => (
              <motion.span
                key={s.category.id}
                layout="position"
                style={{ background: s.category.color }}
                initial={{ flexGrow: 0.0001 }}
                animate={{ flexGrow: Math.max(0.0001, s.amount), marginRight: s.amount ? 0 : -3 }}
                transition={{ ...springFill, delay: 0.15 + i * 0.05 }}
              />
            ))}
          </div>
        </Glass>

        {/* Kategori dağılımı: çubuk veya halka */}
        <div className="home-sec-row">
          <h2 className="home-sec">Kategoriler</h2>
          <ChartToggle mode={chartMode} onChange={setChartMode} />
        </div>
        <CategoryChart summary={month} mode={chartMode} onOpen={openDetail} />

        {/* Son harcamalar: kaydırınca camın altından akar */}
        <h2 className="home-sec">Son harcamalar</h2>
        <Glass className="home-list keto-glass-card">
          {recent.length === 0 && (
            <motion.div className="home-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <b>Henüz harcama yok</b>
              <span>Sağ alttaki + ile ilk harcamanı ekle.</span>
            </motion.div>
          )}
          <AnimatePresence initial={false}>
            {recent.map((e) => {
              const c = categoryById(e.categoryId);
              return (
                <motion.div
                  key={e.id}
                  layout
                  className={`home-row-wrap ${justAdded === e.id ? "is-new" : ""}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={springMove}
                >
                  <SwipeRow onDelete={() => deleteExpense(e)}>
                    <Row
                      emoji={c.emoji}
                      title={e.note || c.name}
                      subtitle={`${e.note ? c.name + " · " : ""}${dateLabel(e.date)}`}
                      detail={<Amount value={e.amount / 100} />}
                      onClick={() => openEdit(e)}
                    />
                  </SwipeRow>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </Glass>

        </>
        )}
      </motion.div>

      {/* Alt cam menü + ekle butonu */}
      <div className="home-dock">
        <Glass className="home-tabs">
          {TABS.map((t) => (
            <motion.button
              key={t.id}
              type="button"
              className={`home-tab ${tab === t.id ? "on" : ""}`}
              onClick={() => setTab(t.id)}
              whileTap={{ scale: 0.9 }}
              transition={springPress}
            >
              {tab === t.id && <motion.span layoutId="home-tab-pill" className="home-tab-pill" transition={springMove} />}
              <Icon name={t.icon} size={22} weight={tab === t.id ? 2 : 1.6} />
              <span>{t.label}</span>
            </motion.button>
          ))}
        </Glass>
        <AddButton
          onClick={() => {
            setEditing(null);
            setSheet(true);
          }}
        />
      </div>

      <CategoryDetail
        categoryId={detail}
        box={detailBox}
        summary={month}
        onClose={closeDetail}
        onEdit={openEdit}
        onDelete={deleteExpense}
      />

      <Toast toast={toast} onDone={hideToast} />

      <AddExpenseSheet
        open={sheet}
        editing={editing}
        onClose={() => setSheet(false)}
        onClosed={() => setEditing(null)}
        onDelete={deleteExpense}
        onSaved={(e) => {
          setJustAdded(e.id);
          setTimeout(() => setJustAdded(null), 1600);
        }}
      />
    </div>
  );
}

/** Ay kartındaki küçük ok: önceki / sonraki ay */
function MonthArrow({ dir, disabled, onClick }: { dir: -1 | 1; disabled: boolean; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      className="home-hero-arrow"
      aria-label={dir < 0 ? "Önceki ay" : "Sonraki ay"}
      disabled={disabled}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={onClick}
      animate={{ opacity: disabled ? 0.3 : 1 }}
      whileTap={disabled ? undefined : { scale: 0.82 }}
      transition={springPress}
    >
      <Icon name={dir < 0 ? "back" : "chevron"} size={18} weight={2.2} />
    </motion.button>
  );
}

/** Henüz yapılmamış sekmeler için geçici ekran */
function ComingSoon({ tab }: { tab: { label: string; icon: IconName } }) {
  return (
    <Glass
      className="home-soon keto-glass-card"
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={springMove}
    >
      <Icon name={tab.icon} size={40} weight={1.6} />
      <b>{tab.label}</b>
      <span>Bu bölüm yakında geliyor.</span>
    </Glass>
  );
}
