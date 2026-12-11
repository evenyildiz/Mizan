// Geçici başlangıç ekranı: kurulumun çalıştığını gösterir.
// Tasarım kimliği bir sonraki adımda buraya aktarılacak.
import { motion } from "motion/react";

export function KetoApp() {
  return (
    <main className="keto-root">
      <motion.h1
        className="keto-wordmark"
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        keto
      </motion.h1>
      <motion.p
        className="keto-sub"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.4 }}
      >
        Kurulum tamam. Tasarım sırada.
      </motion.p>
    </main>
  );
}
