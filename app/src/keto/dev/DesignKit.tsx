// Tasarım kiti: mizan'ın seçilmiş renklerini, yazılarını ve yapı taşlarını tek sayfada gösterir.
// Sadece geliştirme sırasında kullanılır.

import { useState } from "react";
import { Wordmark } from "../design/Logo";
import { Emoji } from "../design/Emoji";
import { Backdrop } from "../design/Glass";
import { CATEGORY_COLORS, DEFAULT_CATEGORIES } from "../design/palettes";
import { Button, AddButton, IconButton, Group, Row, Amount } from "../design/parts";
import "./design-kit.css";

type Theme = "auto" | "light" | "dark";

const SAMPLE_SHARES = [34, 22, 20, 14, 10];

export function DesignKit() {
  const [theme, setTheme] = useState<Theme>("auto");

  return (
    <div className="keto-root" data-theme={theme === "auto" ? undefined : theme}>
      <Backdrop />
      <div className="kit">
        <header className="kit-head">
          <a href="#" className="kit-back">← Ana ekrana dön</a>
          <h1 className="kit-title">Tasarım kiti</h1>
          <p className="kit-lead">mizan'ın seçilmiş renkleri, yazıları ve yapı taşları.</p>
          <div className="kit-seg" role="radiogroup" aria-label="Tema">
            {(["auto", "light", "dark"] as Theme[]).map((t) => (
              <button
                key={t}
                role="radio"
                aria-checked={theme === t}
                className={theme === t ? "on" : ""}
                onClick={() => setTheme(t)}
              >
                {t === "auto" ? "Otomatik" : t === "light" ? "Açık" : "Koyu"}
              </button>
            ))}
          </div>
        </header>

        <div className="kit-two">
          <section className="kit-sec">
            <h2 className="kit-h2">Logo yazısı</h2>
            <div className="kit-card kit-logo">
              <div className="kit-logo-big"><Wordmark size={56} withMark withSlogan /></div>
            </div>
          </section>

          <section className="kit-sec">
            <h2 className="kit-h2">Palet · Blush</h2>
            <div className="kit-card">
              <div className="kit-swatches">
                {[
                  ["Lavanta pembesi", "#FFEEF2"],
                  ["Tül pembe", "#FFE4F3"],
                  ["Orkide", "#FFC8FB"],
                  ["İsli gül", "#A26769"],
                  ["Böğürtlen", "#582C4D"],
                  ["'Bu ay' kartı", "var(--keto-hero)"],
                ].map(([n, c]) => (
                  <div key={n} className="kit-sw">
                    <i style={{ background: c }} />
                    <span>{n}</span>
                  </div>
                ))}
              </div>
              <p className="kit-cap">"Bu ay" kartı böğürtlenden isli güle geçer. Silme ve uyarılarda palete uyan bir kırmızı kullanılır.</p>
            </div>
          </section>
        </div>

        <section className="kit-sec">
          <h2 className="kit-h2">Kategori renkleri</h2>
          <div className="kit-card kit-pal">
            <div className="kit-bar" aria-hidden="true">
              {SAMPLE_SHARES.map((s, i) => (
                <span key={i} style={{ flex: s, background: CATEGORY_COLORS[i] }} />
              ))}
            </div>
            <ul className="kit-cats">
              {DEFAULT_CATEGORIES.map((c, i) => (
                <li key={c.name}>
                  <Emoji char={c.emoji} size={30} className="kit-cat-emoji" />
                  <span className="kit-cat-name">{c.name}</span>
                  <i className="kit-cat-dot" style={{ background: c.color }} />
                  <span className="kit-cat-pct">%{SAMPLE_SHARES[i]}</span>
                </li>
              ))}
            </ul>
            <div className="kit-extra">
              <span>Yeni kategoriler için:</span>
              {CATEGORY_COLORS.slice(5).map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
            </div>
          </div>
        </section>

        <div className="kit-two">
          <section className="kit-sec">
            <h2 className="kit-h2">Yazılar ve tutarlar</h2>
            <div className="kit-card kit-type">
              <span className="kit-cap">Bu ay</span>
              <Amount value={12480.5} size="xl" />
              <div className="kit-amounts">
                {[
                  ["Kahve", 85],
                  ["Market", 1243.9],
                  ["Kira", 18500],
                ].map(([n, v]) => (
                  <div key={n as string}>
                    <span>{n}</span>
                    <Amount value={v as number} />
                  </div>
                ))}
              </div>
              <div className="kit-scale">
                <span style={{ font: "var(--keto-large-title)" }}>Büyük başlık</span>
                <span style={{ font: "var(--keto-title-2)" }}>Başlık</span>
                <span style={{ font: "var(--keto-headline)" }}>Vurgulu metin</span>
                <span style={{ font: "var(--keto-body)" }}>Normal metin</span>
                <span style={{ font: "var(--keto-footnote)", color: "var(--keto-label-2)" }}>Dipnot</span>
              </div>
            </div>
          </section>

          <section className="kit-sec">
            <h2 className="kit-h2">Butonlar</h2>
            <div className="kit-card kit-btns">
              <Button>Kaydet</Button>
              <Button kind="tinted" icon="export">Yedek al</Button>
              <Button kind="plain">Vazgeç</Button>
              <div className="kit-btn-row">
                <AddButton />
                <IconButton icon="chart" label="Özet" />
                <IconButton icon="clock" label="Geçmiş" />
                <IconButton icon="gear" label="Ayarlar" />
              </div>
            </div>
            <h2 className="kit-h2 kit-h2-gap">Gruplanmış liste</h2>
            <Group title="Ayarlar">
              <Row icon="chart" title="Kategoriler" detail="5" chevron />
              <Row icon="other" iconColor="#A99AA5" title="Para birimi" detail="TL" chevron />
              <Row icon="export" iconColor="#7C8DCB" title="Yedek al" chevron />
            </Group>
          </section>
        </div>
      </div>
    </div>
  );
}
