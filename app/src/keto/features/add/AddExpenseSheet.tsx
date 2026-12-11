// Gider ekleme ve düzenleme paneli.
// Ekleme (3 saniye, tek el): tutarı yaz → kategoriye dokun → kaydedildi.
// Düzenleme: listedeki bir harcamaya dokununca aynı panel o harcamanın
// bilgileriyle açılır; kategoriye dokununca sadece seçilir, sağ üstteki
// "Kaydet" ile kaydedilir.
// Kategori sırasının sonundaki "Yeni" ile kategori eklenir.

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { Sheet } from "../../design/Sheet";
import { Glass } from "../../design/Glass";
import { Icon } from "../../design/Icon";
import { Emoji } from "../../design/Emoji";
import { RollingText } from "../../design/Rolling";
import { springMove, springPress } from "../../design/motion";
import { useExpenses } from "../../data/store";
import { dateLabel, displayAmountInput, parseAmountInput, pressAmountKey, todayISO } from "../../data/format";
import type { Expense } from "../../data/types";
import { COLOR_CHOICES } from "../../design/palettes";
import "./add.css";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ",", "0", "⌫"];

/** Yeni kategori için seçilebilecek emojiler */
const EMOJI_CHOICES = [
  "🛒", "☕", "🍔", "🍺", "👕", "💊", "🏥", "⛽", "🚗", "✈️",
  "🎁", "📚", "🎓", "💡", "📱", "💻", "🎮", "🎬", "🐶", "🐱",
  "💇", "🏋️", "⚽", "🎵", "🧾", "💳", "👶", "🌿", "🧴", "🏖️",
];

/** Kuruştan klavye metnine: 125050 → "1250,5" */
function kurusToInput(k: number) {
  const int = Math.floor(k / 100);
  const frac = String(k % 100).padStart(2, "0").replace(/0+$/, "");
  return frac ? `${int},${frac}` : String(int);
}

export function AddExpenseSheet({
  open,
  editing,
  onClose,
  onClosed,
  onSaved,
  onDelete,
}: {
  open: boolean;
  /** Verilirse panel bu harcamayı düzenler */
  editing?: Expense | null;
  onClose: () => void;
  onClosed?: () => void;
  onSaved?: (e: Expense) => void;
  /** düzenlenen harcamayı sil (hemen silinir, "Geri al" ile geri gelir) */
  onDelete?: (e: Expense) => void;
}) {
  const { categories, addExpense, updateExpense, addCategory, suggestColor } = useExpenses();
  const [text, setText] = useState("");
  const [date, setDate] = useState(todayISO());
  const [note, setNote] = useState("");
  const [noteOpen, setNoteOpen] = useState(false);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [newCat, setNewCat] = useState(false);
  const dateInput = useRef<HTMLInputElement>(null);
  const catsRef = useRef<HTMLDivElement>(null);
  const shake = useAnimationControls();

  const isEdit = !!editing;
  const kurus = parseAmountInput(text);
  const ready = kurus > 0;

  // Panel her açılışta temiz başlar; düzenlemedeysek harcamanın bilgileri dolar
  useEffect(() => {
    if (!open) return;
    setSavingId(null);
    setNewCat(false);
    setNoteOpen(false);
    setText(editing ? kurusToInput(editing.amount) : "");
    setDate(editing ? editing.date : todayISO());
    setNote(editing?.note ?? "");
    setCategoryId(editing ? editing.categoryId : null);
  }, [open, editing]);

  const reset = () => {
    setText("");
    setDate(todayISO());
    setNote("");
    setNoteOpen(false);
    setCategoryId(null);
    setSavingId(null);
    setNewCat(false);
    onClosed?.();
  };

  const press = (k: string) => setText((t) => pressAmountKey(t, k));
  const nudge = () => {
    shake.start({ x: [0, -10, 9, -6, 4, 0], transition: { duration: 0.4 } });
  };

  const pickCategory = (id: string) => {
    if (savingId) return;
    if (isEdit) {
      setCategoryId(id);
      return;
    }
    if (!ready) return nudge();
    setSavingId(id);
    const expense = addExpense({ amount: kurus, categoryId: id, date, note });
    onSaved?.(expense);
    setTimeout(onClose, 260);
  };

  const saveEdit = () => {
    if (!editing || !categoryId) return;
    if (!ready) return nudge();
    updateExpense(editing.id, { amount: kurus, categoryId, date, note: note.trim() || undefined });
    onSaved?.(editing);
    onClose();
  };

  // Bilgisayarda klavyeyle de yazılabilsin
  useEffect(() => {
    if (!open || newCat) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === "," || e.key === ".") press(",");
      else if (e.key === "Backspace") press("⌫");
      else if (e.key === "Escape") onClose();
      else return;
      e.preventDefault();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, newCat, onClose]);

  const openDatePicker = () => {
    const el = dateInput.current;
    if (!el) return;
    try {
      el.showPicker();
    } catch {
      el.focus();
      el.click();
    }
  };

  const onCategoryCreated = (id: string) => {
    setNewCat(false);
    if (isEdit) setCategoryId(id);
    // yeni kategori sıranın sonunda: görünsün diye sona kaydır
    setTimeout(() => {
      const el = catsRef.current;
      el?.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    }, 350);
  };

  return (
    <Sheet
      open={open}
      onClose={onClose}
      onClosed={reset}
      label={isEdit ? "Harcamayı düzenle" : "Yeni harcama"}
      className="add"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {newCat ? (
          <NewCategory
            key="new"
            initialColor={suggestColor()}
            onCancel={() => setNewCat(false)}
            onCreate={(name, emoji, color) => onCategoryCreated(addCategory({ name, emoji, color }).id)}
          />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={springMove}
          >
            <div className="add-top">
              <button type="button" className="add-link" onClick={onClose}>Vazgeç</button>
              <span className="add-title">{isEdit ? "Harcamayı düzenle" : "Yeni harcama"}</span>
              {isEdit ? (
                <button type="button" className="add-link add-link-strong" onClick={saveEdit}>Kaydet</button>
              ) : (
                <span />
              )}
            </div>

            {/* Tutar */}
            <motion.div className={`add-amount ${ready ? "" : "is-empty"}`} animate={shake}>
              <span className="add-currency">₺</span>
              <RollingText text={displayAmountInput(text)} />
            </motion.div>

            {/* Tarih ve not */}
            <div className="add-chips">
              <Glass interactive className="add-chip" onClick={openDatePicker} role="button" aria-label="Tarih seç">
                <Icon name="calendar" size={17} />
                <span>{dateLabel(date)}</span>
                <input
                  ref={dateInput}
                  className="add-date-input"
                  type="date"
                  value={date}
                  max={todayISO()}
                  onChange={(e) => e.target.value && setDate(e.target.value)}
                  tabIndex={-1}
                  aria-hidden="true"
                />
              </Glass>
              <Glass
                interactive
                className={`add-chip ${note ? "has-note" : ""}`}
                onClick={() => setNoteOpen((v) => !v)}
                role="button"
                aria-label="Not ekle"
              >
                <Icon name="pencil" size={17} />
                <span className="add-chip-note">{note || "Not ekle"}</span>
              </Glass>
            </div>
            <AnimatePresence initial={false}>
              {noteOpen && (
                <motion.div
                  className="add-note"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={springMove}
                >
                  <input
                    autoFocus
                    type="text"
                    placeholder="Ne için? (isteğe bağlı)"
                    value={note}
                    maxLength={80}
                    onChange={(e) => setNote(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && setNoteOpen(false)}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Kategori */}
            <p className="add-hint">
              {isEdit ? "Kategoriyi değiştirmek için dokun" : ready ? "Kategoriye dokun, kaydedilsin" : "Önce tutarı yaz"}
            </p>
            {/* yana kaydırırken panel aşağı sürüklenmesin */}
            <div
              ref={catsRef}
              className={`add-cats ${ready || isEdit ? "is-ready" : ""}`}
              onPointerDown={(e) => e.stopPropagation()}
            >
              {categories.map((c) => {
                const picked = savingId === c.id || (isEdit && categoryId === c.id);
                return (
                  <motion.button
                    key={c.id}
                    type="button"
                    className={`add-cat ${picked ? "is-picked" : ""}`}
                    onClick={() => pickCategory(c.id)}
                    whileTap={{ scale: 0.88 }}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={savingId === c.id ? { opacity: 1, scale: [1, 1.18, 1] } : { opacity: 1, scale: 1 }}
                    transition={springPress}
                  >
                    <span className="add-cat-icon" style={{ ["--cat" as string]: c.color }}>
                      <Emoji char={c.emoji} size={30} />
                      <AnimatePresence>
                        {picked && (
                          <motion.span
                            className="add-cat-check"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={springPress}
                          >
                            <Icon name="check" size={14} weight={2.6} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                    <span className="add-cat-name">{c.name}</span>
                  </motion.button>
                );
              })}
              <motion.button
                type="button"
                className="add-cat add-cat-new"
                onClick={() => setNewCat(true)}
                whileTap={{ scale: 0.88 }}
                transition={springPress}
              >
                <span className="add-cat-icon">
                  <Icon name="plus" size={22} weight={2} />
                </span>
                <span className="add-cat-name">Yeni</span>
              </motion.button>
            </div>

            {/* Rakam klavyesi */}
            <div className="add-keys">
              {KEYS.map((k) => (
                <Glass key={k} interactive className="add-key" onClick={() => press(k)} role="button" aria-label={k === "⌫" ? "Sil" : k}>
                  {k === "⌫" ? <span className="add-key-del">⌫</span> : k}
                </Glass>
              ))}
            </div>

            {isEdit && onDelete && (
              <motion.button
                type="button"
                className="add-delete"
                whileTap={{ scale: 0.95 }}
                transition={springPress}
                onClick={() => {
                  onDelete(editing!);
                  onClose();
                }}
              >
                <Icon name="trash" size={18} weight={1.9} />
                Harcamayı sil
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Sheet>
  );
}

/** Yeni kategori: ad + emoji seçimi. Renk paletten otomatik gelir. */
function NewCategory({
  initialColor,
  onCancel,
  onCreate,
}: {
  initialColor: string;
  onCancel: () => void;
  onCreate: (name: string, emoji: string, color: string) => void;
}) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState(EMOJI_CHOICES[0]);
  const [color, setColor] = useState(initialColor);
  const customInput = useRef<HTMLInputElement>(null);
  const isCustom = !COLOR_CHOICES.some((c) => c.toLowerCase() === color.toLowerCase());
  const ok = name.trim().length > 0;
  const create = () => {
    if (ok) onCreate(name, emoji, color);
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
        <button type="button" className="add-link" onClick={onCancel}>Geri</button>
        <span className="add-title">Yeni kategori</span>
        <button type="button" className="add-link add-link-strong" onClick={create} disabled={!ok}>Ekle</button>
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
          autoFocus
          type="text"
          className="add-newcat-name"
          placeholder="Kategori adı"
          value={name}
          maxLength={20}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") create();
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
        {EMOJI_CHOICES.map((e) => (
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
    </motion.div>
  );
}
