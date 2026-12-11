// Alt menünün üstünde yüzen küçük cam bildirim (ör. "Harcama silindi · Geri al").
// Aşağıdan yaylanarak gelir, birkaç saniye sonra kendiliğinden kaybolur.

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Glass } from "./Glass";
import { springMove, springPress } from "./motion";

export type ToastData = { id: string; text: string; action?: { label: string; run: () => void } };

export function Toast({ toast, onDone, ms = 5000 }: { toast: ToastData | null; onDone: () => void; ms?: number }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onDone, ms);
    return () => clearTimeout(t);
  }, [toast, onDone, ms]);

  return (
    <div className="keto-toast-wrap" aria-live="polite">
      <AnimatePresence mode="popLayout">
        {toast && (
          <Glass
            key={toast.id}
            className="keto-toast"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={springMove}
          >
            <span>{toast.text}</span>
            {toast.action && (
              <motion.button
                type="button"
                className="keto-toast-btn"
                whileTap={{ scale: 0.9 }}
                transition={springPress}
                onClick={() => {
                  toast.action!.run();
                  onDone();
                }}
              >
                {toast.action.label}
              </motion.button>
            )}
          </Glass>
        )}
      </AnimatePresence>
    </div>
  );
}
