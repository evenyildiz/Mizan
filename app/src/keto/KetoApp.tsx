// Keto'nun giriş noktası.
// Varsayılan: ana ekran. Geliştirme için tasarım kiti adresin sonuna #kit
// yazınca açılır.
import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { DesignKit } from "./dev/DesignKit";
import { HomeScreen } from "./features/home/HomeScreen";
import { Splash } from "./design/Splash";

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
  return (
    <MotionConfig reducedMotion="user">
      {hash === "#kit" ? <DesignKit /> : <HomeScreen />}
      {hash !== "#kit" && <Splash />}
    </MotionConfig>
  );
}
