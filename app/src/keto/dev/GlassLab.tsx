// Cam ve animasyon deneme ekranı.
// Gerçek ana ekran değil: cam efektini, gölgeleri, yaylanmayı ve
// dokunma tepkisini denemen için hazırlandı. Veriler örnek.

import { useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Backdrop, Glass } from "../design/Glass";
import { Icon, type IconName } from "../design/Icon";
import { Wordmark } from "../design/Logo";
import { Emoji } from "../design/Emoji";
import { DEFAULT_CATEGORIES } from "../design/palettes";
import { AddButton, Amount, IconButton, Row, formatTL } from "../design/parts";
import { springFill, springMove, springPress, springSheet } from "../design/motion";
import "./lab.css";

type Theme = "auto" | "light" | "dark";
const THEME_NEXT: Record<Theme, Theme> = { auto: "light", light: "dark", dark: "auto" };
const THEME_ICON: Record<Theme, IconName> = { auto: "auto", light: "sun", dark: "moon" };
const THEME_NAME: Record<Theme, string> = { auto: "Otomatik", light: "Açık", dark: "Koyu" };

// Denenen paletler (palet düğmesi)
const PALETTES = [
  { id: "summer", name: "Summer" },
  { id: "nightfall", name: "Vivid" },
  { id: "contrast", name: "Contrast" },
  { id: "earthy", name: "Earthy" },
  { id: "blush", name: "Blush" },
];

const SHARES = [34, 22, 20, 14, 10];
const TOTAL = 12480.5;

const SAMPLE = [
  ["Öğle yemeği", 0, 245, "Bugün"],
  ["Metro kartı", 1, 100, "Bugün"],
  ["Sinema", 3, 320, "Dün"],
  ["Market", 0, 1243.9, "Dün"],
  ["Elektrik faturası", 2, 865.4, "8 Ara"],
  ["Taksi", 1, 210, "7 Ara"],
  ["Kahve", 0, 85, "7 Ara"],
  ["Konser bileti", 3, 950, "5 Ara"],
  ["Kira", 2, 18500, "1 Ara"],
  ["Kırtasiye", 4, 140, "1 Ara"],
] as const;

const TABS: { id: string; label: string; icon: IconName }[] = [
  { id: "ozet", label: "Özet", icon: "chart" },
  { id: "gecmis", label: "Geçmiş", icon: "clock" },
  { id: "ayarlar", label: "Ayarlar", icon: "gear" },
];

export function GlassLab() {
  const [theme, setTheme] = useState<Theme>("auto");
  const [tab, setTab] = useState("ozet");
  const [sheet, setSheet] = useState(false);
  const [palette, setPalette] = useState(() => localStorage.getItem("keto-trial-palette") ?? "summer");
  const pickPalette = (id: string) => {
    setPalette(id);
    localStorage.setItem("keto-trial-palette", id);
  };

  // Kaydırınca büyük başlık küçülüp üstteki cama yerleşir
  const { scrollY } = useScroll();
  const bigOpacity = useTransform(scrollY, [0, 50], [1, 0]);
  const bigScale = useTransform(scrollY, [-80, 0, 60], [1.08, 1, 0.92]);
  const barOpacity = useTransform(scrollY, [30, 70], [0, 1]);

  return (
    <div
      className="keto-root lab"
      data-theme={theme === "auto" ? undefined : theme}
      data-palette={palette === "summer" ? undefined : palette}
    >
      <Backdrop />

      {/* Üst cam başlık: kaydırınca belirir */}
      <motion.header className="lab-top keto-glass" style={{ opacity: barOpacity }}>
        <Wordmark size={19} withMark />
      </motion.header>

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

        {/* Palet denemesi */}
        <Glass className="lab-pal" role="radiogroup" aria-label="Palet">
          {PALETTES.map((p) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={palette === p.id}
              className={palette === p.id ? "on" : ""}
              onClick={() => pickPalette(p.id)}
            >
              {palette === p.id && <motion.span layoutId="lab-pal-pill" className="lab-pal-pill" transition={springMove} />}
              <span>{p.name}</span>
            </button>
          ))}
        </Glass>

        {/* Bu ay kartı */}
        <motion.section
          className="lab-hero"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={springMove}
          whileTap={{ scale: 0.98 }}
        >
          <span className="lab-hero-cap">Aralık · bu ay</span>
          <Amount value={TOTAL} size="xl" />
          <span className="lab-hero-sub">18 harcama · günde ortalama {formatTL(TOTAL / 11)}</span>
          <div className="lab-hero-bar">
            {SHARES.map((s, i) => (
              <motion.span
                key={i}
                style={{ background: DEFAULT_CATEGORIES[i].color }}
                initial={{ flexGrow: 0.0001 }}
                animate={{ flexGrow: s }}
                transition={{ ...springFill, delay: 0.15 + i * 0.05 }}
              />
            ))}
          </div>
        </motion.section>

        {/* Kategoriler: çubuklar soldan sağa dolar */}
        <h2 className="lab-sec">Kategoriler</h2>
        <div className="lab-card">
          {DEFAULT_CATEGORIES.map((c, i) => (
            <div key={c.name} className="lab-cat">
              <Emoji char={c.emoji} size={30} className="keto-row-emoji" />
              <div className="lab-cat-main">
                <div className="lab-cat-line">
                  <span>{c.name}</span>
                  <Amount value={(TOTAL * SHARES[i]) / 100} />
                </div>
                <div className="lab-cat-track">
                  <motion.i
                    style={{ background: c.color }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: SHARES[i] / SHARES[0] }}
                    transition={{ ...springFill, delay: 0.25 + i * 0.06 }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Son harcamalar: kaydırınca camın altından akar */}
        <h2 className="lab-sec">Son harcamalar</h2>
        <div className="keto-group-body">
          {SAMPLE.map(([title, cat, amount, day]) => (
            <Row
              key={title}
              emoji={DEFAULT_CATEGORIES[cat].emoji}
              title={title}
              subtitle={`${DEFAULT_CATEGORIES[cat].name} · ${day}`}
              detail={<Amount value={amount} />}
            />
          ))}
        </div>

        <Glass className="lab-note">
          <b>Denenecekler</b>
          <ul>
            <li>Sayfayı kaydır: başlık küçülüp üstteki cama yerleşir, liste camların altından akar.</li>
            <li>Cam butonlara bas: hafifçe büyüyüp parmağının değdiği yerden parlar.</li>
            <li>Karta ve satırlara bas: içeri çöküp yaylanarak geri gelir.</li>
            <li>+ butonuna bas: panel aşağıdan yaylanarak gelir, aşağı sürükleyerek kapat.</li>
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
        <AddButton onClick={() => setSheet(true)} />
      </div>

      <AddSheet open={sheet} onClose={() => setSheet(false)} />
    </div>
  );
}

/** Ekleme paneli denemesi: aşağıdan yaylanarak gelir, aşağı sürükleyince kapanır */
function AddSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [digits, setDigits] = useState("");
  const value = digits ? Number(digits) / 100 : 0;
  const press = (k: string) =>
    setDigits((d) => (k === "⌫" ? d.slice(0, -1) : (d + k).replace(/^0+/, "").slice(0, 9)));

  return (
    <AnimatePresence onExitComplete={() => setDigits("")}>
      {open && (
        <>
          <motion.div
            key="dim"
            className="lab-dim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            key="sheet"
            className="lab-sheet keto-glass"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={springSheet}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.9 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 600) onClose();
            }}
          >
            <span className="lab-grabber" />
            <p className="lab-sheet-cap">Yeni harcama (deneme)</p>
            <motion.div
              key={digits.length}
              className="lab-sheet-amount"
              initial={{ scale: 0.96, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={springPress}
            >
              <Amount value={value} size="xl" />
            </motion.div>
            <div className="lab-keys">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "00", "0", "⌫"].map((k) => (
                <Glass key={k} interactive className="lab-key" onClick={() => press(k)} role="button" aria-label={k}>
                  {k}
                </Glass>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
