// Tasarım kiti: Keto'nun renklerini, yazılarını ve yapı taşlarını tek sayfada gösterir.
// Gerçek ekranlar yapılınca bu sayfa sadece geliştirme sırasında kullanılacak.

import { useEffect, useState } from "react";
import { Icon } from "../design/Icon";
import { Wordmark, LensMark } from "../design/Logo";
import { PALETTES, DEFAULT_CATEGORIES } from "../design/palettes";
import { APP_PALETTES, makeSchemes, type Scheme } from "../design/schemes";
import { Button, AddButton, IconButton, Group, Row, Amount } from "../design/parts";
import "./design-kit.css";

type Theme = "auto" | "light" | "dark";

const SAMPLE_SHARES = [34, 22, 20, 14, 10]; // örnek ay dağılımı (%)

function useResolvedTheme(theme: Theme): "light" | "dark" {
  const [sysDark, setSysDark] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches);
  useEffect(() => {
    const m = matchMedia("(prefers-color-scheme: dark)");
    const on = () => setSysDark(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return theme === "auto" ? (sysDark ? "dark" : "light") : theme;
}

const RECENT = [
  { cat: 0, title: "Öğle yemeği", amount: 245 },
  { cat: 1, title: "Metro kartı", amount: 100 },
  { cat: 3, title: "Sinema", amount: 320 },
];

/** Yeni paletin bir seçeneğini küçük bir ana ekran taslağında gösterir */
function MiniHome({ scheme, mode }: { scheme: Scheme; mode: "light" | "dark" }) {
  const v = scheme[mode];
  return (
    <div className="mini" style={{ background: v.bg, color: v.label }}>
      <div className="mini-top" style={{ color: v.accent }}>
        <Wordmark size={22} withMark />
        <Icon name="gear" size={20} />
      </div>
      <div className="mini-hero" style={{ background: v.hero, color: v.heroText }}>
        <span className="mini-cap">Bu ay</span>
        <span className="mini-total">
          <Amount value={12480.5} size="xl" />
        </span>
        <div className="kit-bar mini-bar" aria-hidden="true">
          {SAMPLE_SHARES.map((s, i) => (
            <span key={i} style={{ flex: s, background: PALETTES[0].colors[i] }} />
          ))}
        </div>
      </div>
      <span className="mini-sec" style={{ color: v.label2 }}>Son harcamalar</span>
      <div className="mini-list" style={{ background: v.card }}>
        {RECENT.map((r) => (
          <div key={r.title} className="mini-row">
            <span className="mini-emoji">{DEFAULT_CATEGORIES[r.cat].emoji}</span>
            <span className="mini-row-t">
              {r.title}
              <small style={{ color: v.label2 }}>{DEFAULT_CATEGORIES[r.cat].name}</small>
            </span>
            <Amount value={r.amount} />
          </div>
        ))}
        <div className="mini-row mini-swipe">
          <span className="mini-emoji">{DEFAULT_CATEGORIES[2].emoji}</span>
          <span className="mini-row-t">
            Elektrik faturası
            <small style={{ color: v.label2 }}>Ev</small>
          </span>
          <span className="mini-del" style={{ background: v.warn }}>Sil</span>
        </div>
      </div>
      <button type="button" className="mini-add" style={{ background: v.add, color: v.onAdd }} aria-label="Ekle">
        <Icon name="plus" size={26} weight={2} />
      </button>
    </div>
  );
}

export function DesignKit() {
  const [theme, setTheme] = useState<Theme>("auto");
  const mode = useResolvedTheme(theme);
  const [palId, setPalId] = useState("summer");
  const pal = APP_PALETTES.find((p) => p.id === palId)!;
  const schemes = makeSchemes(pal);

  return (
    <div className="keto-root" data-theme={theme === "auto" ? undefined : theme}>
      <div className="kit">
        <header className="kit-head">
          <h1 className="kit-title">Tasarım kiti</h1>
          <p className="kit-lead">
            Keto'nun renkleri, yazıları ve butonları. Seçmen gereken iki yer var:{" "}
            <b>yeni paletin nasıl kullanılacağı</b> ve <b>kategori renkleri</b>.
          </p>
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

        {/* 1. Logo yazısı (seçildi: mercekli) */}
        <section className="kit-sec">
          <h2 className="kit-h2"><span className="kit-pick kit-done">Seçildi</span> Logo yazısı</h2>
          <div className="kit-card kit-logo kit-logo-one">
            <div className="kit-logo-big"><Wordmark size={56} withMark /></div>
            <div className="kit-logo-bar">
              <Wordmark size={22} withMark />
              <IconButton icon="gear" label="Ayarlar" />
            </div>
          </div>
        </section>

        {/* 2. Genel palet */}
        <section className="kit-sec">
          <h2 className="kit-h2"><span className="kit-pick">Seç</span> Yeni palet: nasıl kullanılsın?</h2>
          <div className="kit-seg kit-pal-seg" role="radiogroup" aria-label="Palet">
            {APP_PALETTES.map((p) => (
              <button
                key={p.id}
                role="radio"
                aria-checked={palId === p.id}
                className={palId === p.id ? "on" : ""}
                onClick={() => setPalId(p.id)}
              >
                {p.name}
              </button>
            ))}
          </div>
          <div className="kit-card kit-fiery">
            {pal.colors.map((c) => (
              <div key={c.hex} className="kit-fiery-sw">
                <i style={{ background: c.hex }} />
                <code>{c.hex}</code>
              </div>
            ))}
          </div>
          <div className="kit-three kit-minis">
            {schemes.map((sc) => (
              <div key={sc.id}>
                <MiniHome scheme={sc} mode={mode} />
                <h3 className="kit-h3 kit-mini-name">{sc.name}</h3>
                <p className="kit-cap kit-mini-note">{sc.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Kategori renkleri (grafik çubuğu için) */}
        <section className="kit-sec">
          <h2 className="kit-h2"><span className="kit-pick">Seç</span> Kategori renkleri (grafik çubuğu)</h2>
          <div className="kit-three">
            {PALETTES.map((p) => (
              <div key={p.id} className="kit-card kit-pal">
                <h3 className="kit-h3">{p.name}</h3>
                <div className="kit-bar" aria-hidden="true">
                  {SAMPLE_SHARES.map((s, i) => (
                    <span key={i} style={{ flex: s, background: p.colors[i] }} />
                  ))}
                </div>
                <ul className="kit-cats">
                  {DEFAULT_CATEGORIES.map((c, i) => (
                    <li key={c.name}>
                      <span className="kit-cat-emoji">{c.emoji}</span>
                      <span className="kit-cat-name">{c.name}</span>
                      <i className="kit-cat-dot" style={{ background: p.colors[i] }} />
                      <span className="kit-cat-pct">%{SAMPLE_SHARES[i]}</span>
                    </li>
                  ))}
                </ul>
                <div className="kit-extra">
                  <span>Yeni kategoriler için:</span>
                  {p.colors.slice(5).map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </div>
                <p className="kit-cap">{p.note}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="kit-two kit-wide">
          {/* 3. Renkler */}
          <section className="kit-sec">
            <h2 className="kit-h2">Renkler</h2>
            <div className="kit-card">
              <div className="kit-swatches">
                {[
                  ["Vurgu", "var(--keto-accent)"],
                  ["Vurgu (hafif)", "var(--keto-accent-tint)"],
                  ["Zemin", "var(--keto-bg)"],
                  ["Kart", "var(--keto-bg-2)"],
                  ["Yazı", "var(--keto-label)"],
                  ["İkincil yazı", "var(--keto-label-2)"],
                ].map(([n, c]) => (
                  <div key={n} className="kit-sw">
                    <i style={{ background: c }} />
                    <span>{n}</span>
                  </div>
                ))}
              </div>
              <p className="kit-cap">
                Açık temada vurgu derin lacivert <code>#003049</code>, koyu temada açık hali <code>#5FA8D3</code>.
              </p>
            </div>
          </section>

          {/* 4. Yazılar ve tutarlar */}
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
              <p className="kit-cap">Rakamlar alt alta hizalı duruyor, Cüzdan uygulamasındaki gibi.</p>
              <div className="kit-scale">
                <span style={{ font: "var(--keto-large-title)" }}>Büyük başlık</span>
                <span style={{ font: "var(--keto-title-2)" }}>Başlık</span>
                <span style={{ font: "var(--keto-headline)" }}>Vurgulu metin</span>
                <span style={{ font: "var(--keto-body)" }}>Normal metin</span>
                <span style={{ font: "var(--keto-footnote)", color: "var(--keto-label-2)" }}>Dipnot</span>
              </div>
            </div>
          </section>
        </div>

        <div className="kit-two kit-wide">
          {/* 5. Butonlar */}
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
              <p className="kit-cap">Basınca çökme, yaylanma ve cam görünümü bir sonraki adımda eklenecek.</p>
            </div>
          </section>

          {/* 6. Liste */}
          <section className="kit-sec">
            <h2 className="kit-h2">Gruplanmış liste</h2>
            <Group title="Ayarlar" footer="Ayarlar uygulamasındaki gibi gruplanmış satırlar.">
              <Row icon="chart" title="Kategoriler" detail="5" chevron />
              <Row icon="other" iconColor="#8E9AAF" title="Para birimi" detail="TL" chevron />
              <Row icon="export" iconColor="#3D8EC9" title="Yedek al" chevron />
            </Group>
          </section>
        </div>

        <footer className="kit-foot">
          <LensMark size={18} /> keto
        </footer>
      </div>
    </div>
  );
}
