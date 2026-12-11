// Keto'nun giriş noktası.
// Şimdilik iki geliştirme sayfası var: cam/animasyon denemesi (varsayılan)
// ve tasarım kiti (#kit). Gerçek ekranlar geldikçe burası değişecek.
import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { DesignKit } from "./dev/DesignKit";
import { GlassLab } from "./dev/GlassLab";

export function KetoApp() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const on = () => {
      setHash(location.hash);
      window.scrollTo(0, 0);
    };
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);

  // reducedMotion="user": telefonda "Hareketi azalt" açıksa animasyonlar sadeleşir
  return <MotionConfig reducedMotion="user">{hash === "#kit" ? <DesignKit /> : <GlassLab />}</MotionConfig>;
}
