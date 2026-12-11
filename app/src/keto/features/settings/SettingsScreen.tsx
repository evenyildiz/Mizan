// Ayarlar: Ayarlar uygulamasındaki gibi gruplanmış listeler.
//  - Kategoriler: dokununca düzenleme (ad, renk, emoji), sonda "Yeni kategori".
//    Harcaması olan kategori silinemez.
//  - Para birimi: tek para birimi; değişince tüm tutarlar yeni simgeyle gösterilir.
//  - Görünüm: tema (otomatik / açık / koyu).
//  - Hakkında: "mizan nedir, nasıl çalışır?" sayfası ve paylaş.

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Glass } from "../../design/Glass";
import { Icon, type IconName } from "../../design/Icon";
import { Row } from "../../design/parts";
import { Sheet } from "../../design/Sheet";
import { springMove, springPress } from "../../design/motion";
import type { ToastData } from "../../design/Toast";
import { useExpenses } from "../../data/store";
import { CURRENCIES } from "../../data/format";
import type { Category } from "../../data/types";
import { CategoryForm, EMOJI_CHOICES } from "../categories/CategoryForm";
import { BackupRows } from "./Backup";
import { AboutPage, shareApp } from "./AboutPage";
import "./settings.css";

export type Theme = "auto" | "light" | "dark";
const THEMES: { id: Theme; name: string; icon: IconName }[] = [
  { id: "auto", name: "Otomatik", icon: "auto" },
  { id: "light", name: "Açık", icon: "sun" },
  { id: "dark", name: "Koyu", icon: "moon" },
];

export function SettingsScreen({
  theme,
  onTheme,
  onToast,
}: {
  theme: Theme;
  onTheme: (t: Theme) => void;
  onToast: (t: ToastData) => void;
}) {
  const { categories, settings, setCurrency, countInCategory } = useExpenses();
  // açık panel: düzenlenen kategori ya da "yeni"
  const [sheet, setSheet] = useState<{ mode: "new" } | { mode: "edit"; category: Category } | null>(null);
  const [open, setOpen] = useState(false);
  const [about, setAbout] = useState(false);
  const show = (s: NonNullable<typeof sheet>) => {
    setSheet(s);
    setOpen(true);
  };

  return (
    <motion.div className="set" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={springMove}>
      <h1 className="set-title">Ayarlar</h1>

      <Section title="Kategoriler" footer="Harcaması olan bir kategori silinemez. Silmek için önce o harcamaları başka kategoriye taşı.">
        <AnimatePresence initial={false}>
          {categories.map((c) => {
            const n = countInCategory(c.id);
            return (
              <motion.div
                key={c.id}
                layout
                className="set-row-wrap"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={springMove}
              >
                <Row
                  emoji={c.emoji}
                  title={c.name}
                  subtitle={n ? `${n} harcama` : "Harcama yok"}
                  detail={<i className="set-dot" style={{ background: c.color }} />}
                  chevron
                  onClick={() => show({ mode: "edit", category: c })}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
        <motion.div layout transition={springMove} className="set-row-wrap set-add">
          <Row icon="plus" title="Yeni kategori" onClick={() => show({ mode: "new" })} />
        </motion.div>
      </Section>

      <Section
        title="Yedek"
        footer="Verilerin sadece bu cihazda duruyor. Yedek tek bir dosya: Excel'de açılabilir, başka bir cihaza taşınıp geri yüklenebilir. Düzenli yedek almanı öneririm."
      >
        <BackupRows onToast={onToast} />
      </Section>

      <Section title="Para birimi" footer="Değiştirince tüm tutarlar yeni simgeyle gösterilir. Kur çevirisi yapılmaz, rakamlar aynı kalır.">
        {CURRENCIES.map((cur) => (
          <Choice
            key={cur.code}
            on={settings.currency === cur.code}
            onClick={() => setCurrency(cur.code)}
            lead={<span className="set-symbol">{cur.symbol}</span>}
            title={cur.name}
          />
        ))}
      </Section>

      <Section title="Görünüm">
        {THEMES.map((t) => (
          <Choice
            key={t.id}
            on={theme === t.id}
            onClick={() => onTheme(t.id)}
            lead={<Icon name={t.icon} size={20} />}
            title={t.name}
          />
        ))}
      </Section>

      <Section title="Hakkında" footer="Çevrene mizan'ı anlatmak için bu sayfayı gösterebilir ya da adresi paylaşabilirsin.">
        <Row icon="info" title="mizan nedir, nasıl çalışır?" chevron onClick={() => setAbout(true)} />
        <Row icon="export" title="mizan'ı paylaş" onClick={() => shareApp(onToast)} />
      </Section>

      <AboutPage open={about} onClose={() => setAbout(false)} onToast={onToast} />

      <CategorySheet
        open={open}
        target={sheet}
        onClose={() => setOpen(false)}
        onClosed={() => setSheet(null)}
        onToast={onToast}
      />
    </motion.div>
  );
}

function Section({ title, footer, children }: { title: string; footer?: string; children: ReactNode }) {
  return (
    <section className="set-sec">
      <h2 className="set-sec-title">{title}</h2>
      <Glass className="home-list keto-glass-card">{children}</Glass>
      {footer && <p className="set-sec-foot">{footer}</p>}
    </section>
  );
}

/** Seçim satırı: seçili olanın sağında onay işareti belirir */
function Choice({ on, onClick, lead, title }: { on: boolean; onClick: () => void; lead: ReactNode; title: string }) {
  return (
    <motion.div
      className={`keto-row set-choice ${on ? "on" : ""}`}
      role="radio"
      aria-checked={on}
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      whileTap={{ scale: 0.985 }}
      transition={springPress}
    >
      <span className="set-lead">{lead}</span>
      <span className="keto-row-title">{title}</span>
      <AnimatePresence>
        {on && (
          <motion.span
            className="set-check"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={springPress}
          >
            <Icon name="check" size={20} weight={2.4} />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/** Kategori paneli: yeni kategori ya da düzenleme (+ silme) */
function CategorySheet({
  open,
  target,
  onClose,
  onClosed,
  onToast,
}: {
  open: boolean;
  target: { mode: "new" } | { mode: "edit"; category: Category } | null;
  onClose: () => void;
  onClosed: () => void;
  onToast: (t: ToastData) => void;
}) {
  const { categories, addCategory, updateCategory, removeCategory, restoreCategory, countInCategory, suggestColor } =
    useExpenses();
  const editing = target?.mode === "edit" ? target.category : null;
  const count = editing ? countInCategory(editing.id) : 0;
  const isLast = categories.length <= 1;

  const remove = () => {
    if (!editing) return;
    const r = removeCategory(editing.id);
    if (!r) return;
    onClose();
    onToast({
      id: "cat-" + editing.id,
      text: `${editing.name} silindi`,
      action: { label: "Geri al", run: () => restoreCategory(r.category, r.index) },
    });
  };

  return (
    <Sheet open={open} onClose={onClose} onClosed={onClosed} label={editing ? "Kategoriyi düzenle" : "Yeni kategori"} className="add">
      {target && (
        <CategoryForm
          key={editing?.id ?? "new"}
          title={editing ? "Kategoriyi düzenle" : "Yeni kategori"}
          submitLabel={editing ? "Kaydet" : "Ekle"}
          initial={
            editing
              ? { name: editing.name, emoji: editing.emoji, color: editing.color }
              : { name: "", emoji: EMOJI_CHOICES[0], color: suggestColor() }
          }
          onCancel={onClose}
          onSubmit={(v) => {
            if (editing) updateCategory(editing.id, v);
            else addCategory(v);
            onClose();
          }}
          footer={
            editing &&
            (count > 0 || isLast ? (
              <p className="set-cant">
                <Icon name="trash" size={16} weight={1.8} />
                {isLast
                  ? "Son kalan kategori silinemez."
                  : `Bu kategoride ${count} harcama var, bu yüzden silinemez. Önce o harcamaları başka kategoriye taşı.`}
              </p>
            ) : (
              <motion.button type="button" className="add-delete" whileTap={{ scale: 0.95 }} transition={springPress} onClick={remove}>
                <Icon name="trash" size={18} weight={1.9} />
                Kategoriyi sil
              </motion.button>
            ))
          }
        />
      )}
    </Sheet>
  );
}
