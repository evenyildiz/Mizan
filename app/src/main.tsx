// Ana giriş noktası: sadece Keto'yu sayfaya yerleştirir.
// Keto'nun kendisi src/keto klasöründe; ileride galaksi uygulamasına
// "dal" olarak taşınırken o klasörü almak yeterli olacak.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { KetoApp } from "./keto/KetoApp";
import "./keto/keto.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <KetoApp />
  </StrictMode>,
);
