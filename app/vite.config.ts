import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { swSource } from "./src/keto/pwa/swSource";

/** Yapım sonunda "sw.js"yi (internetsiz çalışma) bu sürümün tüm dosyalarının
 *  listesiyle üretir. Liste her sürümde değiştiği için telefon güncellemeyi fark eder. */
function ketoOffline(): Plugin {
  return {
    name: "keto-offline",
    apply: "build",
    generateBundle(_, bundle) {
      const files = Object.keys(bundle).filter((f) => !f.endsWith(".map"));
      // public klasöründekiler (ikonlar, manifest) de dahil
      files.push("manifest.webmanifest", "favicon.svg", "apple-touch-icon.png", "icon-192.png", "icon-512.png");
      const version = new Date().toISOString().replace(/\D/g, "").slice(0, 14);
      this.emitFile({ type: "asset", fileName: "sw.js", source: swSource(version, [...new Set(files)].map((f) => "./" + f)) });
    },
  };
}

export default defineConfig({
  // "./": Keto hangi adreste yayınlanırsa (ör. kullanici.github.io/keto/) orada çalışsın
  base: "./",
  plugins: [react(), ketoOffline()],
});
