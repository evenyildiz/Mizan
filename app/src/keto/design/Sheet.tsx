// Açılan panel (iOS sheet gibi): aşağıdan yaylanarak gelir, arkası kararır,
// aşağı sürükleyince veya arkaya dokununca kapanır. Panelin kendisi sıvı cam.

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Glass } from "./Glass";
import { springSheet } from "./motion";

export function Sheet({
  open,
  onClose,
  onClosed,
  label,
  className = "",
  children,
}: {
  open: boolean;
  onClose: () => void;
  /** Kapanma animasyonu bitince */
  onClosed?: () => void;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <AnimatePresence onExitComplete={onClosed}>
      {open && (
        <>
          <motion.div
            key="dim"
            className="keto-dim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <Glass
            key="sheet"
            className={`keto-sheet ${className}`}
            role="dialog"
            aria-modal="true"
            aria-label={label}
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
            <span className="keto-grabber" />
            {children}
          </Glass>
        </>
      )}
    </AnimatePresence>
  );
}
