// Ana giriş noktası: sadece Keto'yu sayfaya yerleştirir.
// Keto'nun kendisi src/keto klasöründe; ileride galaksi uygulamasına
// "dal" olarak taşınırken o klasörü almak yeterli olacak.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Önce temel stiller yüklenir, sonra ekranlara özel stiller (sıra önemli)
import "./keto/keto.css";
import { KetoApp } from "./keto/KetoApp";
import { registerOffline } from "./keto/pwa/register";

registerOffline();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <KetoApp />
  </StrictMode>,
);
