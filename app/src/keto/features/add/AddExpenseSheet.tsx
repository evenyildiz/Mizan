// Gider ekleme paneli.
// Akış (3 saniye, tek el): tutarı yaz → kategoriye dokun → kaydedildi.
// Tarih varsayılan olarak bugün; istenirse tarih ve not eklenebilir.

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
import "./add.css";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ",", "0", "⌫"];

export function AddExpenseSheet({
  open,
  onClose,
  onSaved,
}: {
  open: boolean;
  onClose: () => void;
  onSaved?: (e: Expense) => void;
}) {
  const { categories, addExpense } = useExpenses();
  const [text, setText] = useState("");
  const [date, setDate] = useState(todayISO());
  const [note, setNote] = useState("");
  const [noteOpen, setNoteOpen] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const dateInput = useRef<HTMLInputElement>(null);
  const shake = useAnimationControls();

  const kurus = parseAmountInput(text);
  const ready = kurus > 0;

  const reset = () => {
    setText("");
    setDate(todayISO());
    setNote("");
    setNoteOpen(false);
    setSavingId(null);
  };

  const press = (k: string) => setText((t) => pressAmountKey(t, k));

  const save = (categoryId: string) => {
    if (savingId) return;
    if (!ready) {
      // tutar yoksa: tutar hafifçe sallanır
      shake.start({ x: [0, -10, 9, -6, 4, 0], transition: { duration: 0.4 } });
      return;
    }
    setSavingId(categoryId);
    const expense = addExpense({ amount: kurus, categoryId, date, note });
    onSaved?.(expense);
    // seçilen kategori kısa bir an onay gösterir, sonra panel kapanır
    setTimeout(onClose, 260);
  };

  // Bilgisayarda klavyeyle de yazılabilsin
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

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

  return (
    <Sheet open={open} onClose={onClose} onClosed={reset} label="Yeni harcama" className="add">
      <div className="add-top">
        <button type="button" className="add-cancel" onClick={onClose}>Vazgeç</button>
        <span className="add-title">Yeni harcama</span>
        <span className="add-top-space" />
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

      {/* Kategori: dokununca kaydedilir */}
      <p className="add-hint">{ready ? "Kategoriye dokun, kaydedilsin" : "Önce tutarı yaz"}</p>
      <div className={`add-cats ${ready ? "is-ready" : ""}`}>
        {categories.map((c) => (
          <motion.button
            key={c.id}
            type="button"
            className={`add-cat ${savingId === c.id ? "is-saving" : ""}`}
            onClick={() => save(c.id)}
            whileTap={{ scale: 0.88 }}
            animate={savingId === c.id ? { scale: [1, 1.18, 1] } : { scale: 1 }}
            transition={springPress}
          >
            <span className="add-cat-icon" style={{ ["--cat" as string]: c.color }}>
              <Emoji char={c.emoji} size={30} />
              <AnimatePresence>
                {savingId === c.id && (
                  <motion.span
                    className="add-cat-check"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={springPress}
                  >
                    <Icon name="check" size={14} weight={2.6} />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span className="add-cat-name">{c.name}</span>
          </motion.button>
        ))}
      </div>

      {/* Rakam klavyesi */}
      <div className="add-keys">
        {KEYS.map((k) => (
          <Glass key={k} interactive className="add-key" onClick={() => press(k)} role="button" aria-label={k === "⌫" ? "Sil" : k}>
            {k === "⌫" ? <span className="add-key-del">⌫</span> : k}
          </Glass>
        ))}
      </div>
    </Sheet>
  );
}
