// Ana ekran: bu ayın toplamı, kategorilere göre dağılım ve son harcamalar.
// Alttaki cam menüden sekmeler, + ile harcama ekleme; listedeki harcamaya
// dokununca düzenleme.

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Backdrop, Glass } from "../../design/Glass";
import { Icon, type IconName } from "../../design/Icon";
import { Wordmark } from "../../design/Logo";
import { Emoji } from "../../design/Emoji";
import { AddButton, Amount, IconButton, Row } from "../../design/parts";
import { RollingAmount, RollingText } from "../../design/Rolling";
import { springFill, springMove, springPress, springSheet } from "../../design/motion";
import { ExpensesProvider, useExpenses } from "../../data/store";
import { dateLabel, formatKurus, todayISO } from "../../data/format";
import type { Expense } from "../../data/types";
import { AddExpenseSheet } from "../add/AddExpenseSheet";
import "./home.css";

type Theme = "auto" | "light" | "dark";
const THEME_NEXT: Record<Theme, Theme> = { auto: "light", light: "dark", dark: "auto" };
const THEME_ICON: Record<Theme, IconName> = { auto: "auto", light: "sun", dark: "moon" };
const THEME_NAME: Record<Theme, string> = { auto: "Otomatik", light: "Açık", dark: "Koyu" };

const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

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
  const { expenses, categories, categoryById, storageIssue } = useExpenses();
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

  // Bu ayın özeti: toplam, harcama sayısı, kategorilere göre dağılım
  const month = useMemo(() => {
    const today = todayISO();
    const prefix = today.slice(0, 7);
    const list = expenses.filter((e) => e.date.startsWith(prefix));
    const total = list.reduce((s, e) => s + e.amount, 0);
    const byCat = categories.map((c) => list.filter((e) => e.categoryId === c.id).reduce((s, e) => s + e.amount, 0));
    const day = Number(today.slice(8, 10));
    return { name: MONTHS[Number(today.slice(5, 7)) - 1], total, count: list.length, byCat, max: Math.max(1, ...byCat), avg: Math.round(total / day) };
  }, [expenses, categories]);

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

        {tab !== "ozet" ? (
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

        {/* Bu ay kartı */}
        <Glass
          className="home-hero"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={springMove}
          whileTap={{ scale: 0.98 }}
        >
          <span className="home-hero-cap">{month.name} · bu ay</span>
          <RollingAmount kurus={month.total} />
          <span className="home-hero-sub">
            <RollingText text={`${month.count} harcama · günde ortalama ${formatKurus(month.avg)}`} />
          </span>
          <div className="home-hero-bar">
            {month.total === 0 && <span className="home-hero-bar-empty" />}
            {month.total > 0 && categories.map((c, i) => (
              <motion.span
                key={c.id}
                style={{ background: c.color }}
                initial={{ flexGrow: 0.0001 }}
                animate={{ flexGrow: Math.max(0.0001, month.byCat[i]) }}
                transition={{ ...springFill, delay: 0.15 + i * 0.05 }}
              />
            ))}
          </div>
        </Glass>

        {/* Kategoriler: çubuklar soldan sağa dolar */}
        <h2 className="home-sec">Kategoriler</h2>
        <Glass className="home-card keto-glass-card">
          {categories.map((c, i) => (
            <div key={c.id} className="home-cat">
              <Emoji char={c.emoji} size={30} className="keto-row-emoji" />
              <div className="home-cat-main">
                <div className="home-cat-line">
                  <span>{c.name}</span>
                  <Amount value={month.byCat[i] / 100} />
                </div>
                <div className="home-cat-track">
                  <motion.i
                    style={{ background: c.color }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: month.byCat[i] / month.max }}
                    transition={{ ...springFill, delay: 0.25 + i * 0.06 }}
                  />
                </div>
              </div>
            </div>
          ))}
        </Glass>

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
                  <Row
                    emoji={c.emoji}
                    title={e.note || c.name}
                    subtitle={`${e.note ? c.name + " · " : ""}${dateLabel(e.date)}`}
                    detail={<Amount value={e.amount / 100} />}
                    onClick={() => {
                      setEditing(e);
                      setSheet(true);
                    }}
                  />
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

      <AddExpenseSheet
        open={sheet}
        editing={editing}
        onClose={() => setSheet(false)}
        onClosed={() => setEditing(null)}
        onSaved={(e) => {
          setJustAdded(e.id);
          setTimeout(() => setJustAdded(null), 1600);
        }}
      />
    </div>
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
