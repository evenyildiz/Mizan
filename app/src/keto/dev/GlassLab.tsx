// Cam ve animasyon deneme ekranı.
// Gerçek ana ekran değil: cam efektini, gölgeleri, yaylanmayı ve
// dokunma tepkisini denemen için hazırlandı. Veriler örnek.

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Backdrop, Glass } from "../design/Glass";
import { Icon, type IconName } from "../design/Icon";
import { Wordmark } from "../design/Logo";
import { Emoji } from "../design/Emoji";
import { AddButton, Amount, IconButton, Row } from "../design/parts";
import { RollingAmount, RollingText } from "../design/Rolling";
import { springFill, springMove, springPress, springSheet } from "../design/motion";
import { ExpensesProvider, useExpenses } from "../data/store";
import { dateLabel, formatKurus, todayISO } from "../data/format";
import type { Expense } from "../data/types";
import { AddExpenseSheet } from "../features/add/AddExpenseSheet";
import "./lab.css";

type Theme = "auto" | "light" | "dark";
const THEME_NEXT: Record<Theme, Theme> = { auto: "light", light: "dark", dark: "auto" };
const THEME_ICON: Record<Theme, IconName> = { auto: "auto", light: "sun", dark: "moon" };
const THEME_NAME: Record<Theme, string> = { auto: "Otomatik", light: "Açık", dark: "Koyu" };

// Örnek harcamalar (gün: bugünden kaç gün önce). Kalıcı kayıt gelince kalkacak.
const SAMPLE: [string, string, number, number][] = [
  ["Öğle yemeği", "yemek", 245, 0],
  ["Metro kartı", "ulasim", 100, 0],
  ["Sinema", "eglence", 320, 1],
  ["Market", "yemek", 1243.9, 1],
  ["Elektrik faturası", "ev", 865.4, 3],
  ["Taksi", "ulasim", 210, 4],
  ["Kahve", "yemek", 85, 4],
  ["Konser bileti", "eglence", 950, 6],
  ["Kira", "ev", 8500, 9],
  ["Kırtasiye", "diger", 140, 9],
];

function sampleExpenses(): Expense[] {
  const now = new Date();
  return SAMPLE.map(([note, categoryId, tl, ago], i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ago);
    const t = new Date(d.getTime() + (12 - i) * 60000).toISOString();
    return { id: `ornek-${i}`, amount: Math.round(tl * 100), currency: "TRY", categoryId, date: todayISO(d), note, createdAt: t, updatedAt: t };
  });
}

const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

const TABS: { id: string; label: string; icon: IconName }[] = [
  { id: "ozet", label: "Özet", icon: "chart" },
  { id: "gecmis", label: "Geçmiş", icon: "clock" },
  { id: "ayarlar", label: "Ayarlar", icon: "gear" },
];

export function GlassLab() {
  return (
    <ExpensesProvider initial={sampleExpenses()}>
      <Lab />
    </ExpensesProvider>
  );
}

function Lab() {
  const { expenses, categories, categoryById } = useExpenses();
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>("auto");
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
      className="keto-root lab"
      data-theme={theme === "auto" ? undefined : theme}
    >
      <Backdrop />

      {/* Üst cam başlık: kaydırınca belirir */}
      <Glass className="lab-top" style={{ opacity: barOpacity }}>
        <Wordmark size={19} withMark />
      </Glass>

      <motion.div
        className="lab-page"
        animate={sheet ? { scale: 0.94, borderRadius: 28, y: 10 } : { scale: 1, borderRadius: 0, y: 0 }}
        transition={springSheet}
      >
        <div className="lab-head">
          <motion.div style={{ opacity: bigOpacity, scale: bigScale, originX: 0 }}>
            <Wordmark size={34} withMark />
          </motion.div>
          <div className="lab-theme">
            <IconButton
              icon={THEME_ICON[theme]}
              label={`Tema: ${THEME_NAME[theme]}`}
              onClick={() => setTheme((t) => THEME_NEXT[t])}
            />
          </div>
        </div>

        {/* Bu ay kartı */}
        <Glass
          className="lab-hero"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={springMove}
          whileTap={{ scale: 0.98 }}
        >
          <span className="lab-hero-cap">{month.name} · bu ay</span>
          <RollingAmount kurus={month.total} />
          <span className="lab-hero-sub">
            <RollingText text={`${month.count} harcama · günde ortalama ${formatKurus(month.avg)}`} />
          </span>
          <div className="lab-hero-bar">
            {categories.map((c, i) => (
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
        <h2 className="lab-sec">Kategoriler</h2>
        <Glass className="lab-card keto-glass-card">
          {categories.map((c, i) => (
            <div key={c.id} className="lab-cat">
              <Emoji char={c.emoji} size={30} className="keto-row-emoji" />
              <div className="lab-cat-main">
                <div className="lab-cat-line">
                  <span>{c.name}</span>
                  <Amount value={month.byCat[i] / 100} />
                </div>
                <div className="lab-cat-track">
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
        <h2 className="lab-sec">Son harcamalar</h2>
        <Glass className="lab-list keto-glass-card">
          <AnimatePresence initial={false}>
            {recent.map((e) => {
              const c = categoryById(e.categoryId);
              return (
                <motion.div
                  key={e.id}
                  layout
                  className={`lab-row-wrap ${justAdded === e.id ? "is-new" : ""}`}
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

        <Glass className="lab-note">
          <b>Denenecekler</b>
          <ul>
            <li>Sayfayı kaydır: başlık küçülüp üstteki cama yerleşir, liste camların altından akar.</li>
            <li>Cam butonlara bas: hafifçe büyüyüp parmağının değdiği yerden parlar.</li>
            <li>Karta ve satırlara bas: içeri çöküp yaylanarak geri gelir.</li>
            <li>+ butonuna bas, tutarı yaz, kategoriye dokun: harcama listeye eklenir, bu ayın toplamı kayarak güncellenir.</li>
            <li>Kategorilerin sonundaki "Yeni" ile kendi kategorini ekle.</li>
            <li>Son harcamalardan birine dokun: tutarını, kategorisini, tarihini veya notunu değiştir.</li>
            <li>Sağ üstteki düğmeyle açık/koyu temayı değiştir.</li>
          </ul>
          <a href="#kit" className="lab-link">Tasarım kitine git →</a>
        </Glass>
      </motion.div>

      {/* Alt cam menü + ekle butonu */}
      <div className="lab-dock">
        <Glass className="lab-tabs">
          {TABS.map((t) => (
            <motion.button
              key={t.id}
              type="button"
              className={`lab-tab ${tab === t.id ? "on" : ""}`}
              onClick={() => setTab(t.id)}
              whileTap={{ scale: 0.9 }}
              transition={springPress}
            >
              {tab === t.id && <motion.span layoutId="lab-tab-pill" className="lab-tab-pill" transition={springMove} />}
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
