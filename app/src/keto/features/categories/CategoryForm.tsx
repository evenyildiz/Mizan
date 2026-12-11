// Kategori formu: ad, renk ve emoji. Hem harcama ekleme panelindeki "Yeni"de
// hem Ayarlar'da (yeni kategori / düzenleme) aynı form kullanılır.

import { useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Icon } from "../../design/Icon";
import { Emoji } from "../../design/Emoji";
import { springMove, springPress } from "../../design/motion";
import { COLOR_CHOICES } from "../../design/palettes";
import "../add/add.css";

/** Kategori için seçilebilecek emojiler */
export const EMOJI_CHOICES = [
  "🛒", "☕", "🍔", "🍺", "👕", "💊", "🏥", "⛽", "🚗", "✈️",
  "🎁", "📚", "🎓", "💡", "📱", "💻", "🎮", "🎬", "🐶", "🐱",
  "💇", "🏋️", "⚽", "🎵", "🧾", "💳", "👶", "🌿", "🧴", "🏖️",
];

export type CategoryValues = { name: string; emoji: string; color: string };

export function CategoryForm({
  title,
  submitLabel,
  cancelLabel = "Vazgeç",
  initial,
  onCancel,
  onSubmit,
  footer,
}: {
  title: string;
  submitLabel: string;
  cancelLabel?: string;
  initial: CategoryValues;
  onCancel: () => void;
  onSubmit: (v: CategoryValues) => void;
  /** formun altına (ör. "Kategoriyi sil") */
  footer?: ReactNode;
}) {
  const [name, setName] = useState(initial.name);
  const [emoji, setEmoji] = useState(initial.emoji);
  const [color, setColor] = useState(initial.color);
  const customInput = useRef<HTMLInputElement>(null);
  const isCustom = !COLOR_CHOICES.some((c) => c.toLowerCase() === color.toLowerCase());
  // düzenlenen kategorinin emojisi listede yoksa en başa koy
  const emojis = EMOJI_CHOICES.includes(initial.emoji) ? EMOJI_CHOICES : [initial.emoji, ...EMOJI_CHOICES];
  const ok = name.trim().length > 0;
  const submit = () => {
    if (ok) onSubmit({ name: name.trim(), emoji, color });
  };

  return (
    <motion.div
      className="add-newcat"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={springMove}
    >
      <div className="add-top">
        <button type="button" className="add-link" onClick={onCancel}>{cancelLabel}</button>
        <span className="add-title">{title}</span>
        <button type="button" className="add-link add-link-strong" onClick={submit} disabled={!ok}>{submitLabel}</button>
      </div>

      <div className="add-newcat-preview" style={{ ["--cat" as string]: color }}>
        <motion.span
          key={emoji}
          className="add-newcat-emoji"
          initial={{ scale: 0.6, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={springPress}
        >
          <Emoji char={emoji} size={52} />
        </motion.span>
        <input
          autoFocus={!initial.name}
          type="text"
          className="add-newcat-name"
          placeholder="Kategori adı"
          value={name}
          maxLength={20}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
            if (e.key === "Escape") onCancel();
          }}
        />
      </div>

      <p className="add-hint">Bir renk seç</p>
      <div className="add-colors" onPointerDown={(e) => e.stopPropagation()}>
        {COLOR_CHOICES.map((c) => (
          <motion.button
            key={c}
            type="button"
            className={`add-color ${c.toLowerCase() === color.toLowerCase() ? "is-picked" : ""}`}
            style={{ ["--cat" as string]: c }}
            onClick={() => setColor(c)}
            whileTap={{ scale: 0.82 }}
            transition={springPress}
            aria-label={`Renk ${c}`}
          />
        ))}
        {/* Paletin dışında bir renk: cihazın kendi renk seçicisi */}
        <motion.button
          type="button"
          className={`add-color add-color-custom ${isCustom ? "is-picked" : ""}`}
          style={isCustom ? { ["--cat" as string]: color } : undefined}
          onClick={() => customInput.current?.click()}
          whileTap={{ scale: 0.82 }}
          transition={springPress}
          aria-label="Başka bir renk"
        >
          {!isCustom && <Icon name="plus" size={16} weight={2.2} />}
          <input
            ref={customInput}
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            tabIndex={-1}
            aria-hidden="true"
          />
        </motion.button>
      </div>

      <p className="add-hint">Bir emoji seç</p>
      <div className="add-emoji-grid" onPointerDown={(e) => e.stopPropagation()}>
        {emojis.map((e) => (
          <motion.button
            key={e}
            type="button"
            className={`add-emoji ${e === emoji ? "is-picked" : ""}`}
            onClick={() => setEmoji(e)}
            whileTap={{ scale: 0.85 }}
            transition={springPress}
            aria-label={e}
          >
            <Emoji char={e} size={30} />
          </motion.button>
        ))}
      </div>

      {footer}
    </motion.div>
  );
}
