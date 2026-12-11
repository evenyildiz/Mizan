# Teknik kararlar

> Bu dosyayı Claude Code dolduracak. Her teknik kararı "ne seçildi, neden" diye 1-2 cümleyle yazar.
> İleride "bu neden böyle?" diye merak ettiğinde cevap burada olur.


## 2026-12-11: Proje kurulumu

- **Uygulama türü: telefona eklenebilen web uygulaması.** Mağaza gerekmez; iPhone'da ana ekrana eklenip uygulama gibi açılır, bilgisayarda tarayıcıda çalışır, internetsiz de kullanılabilir.
- **Yapım araçları: React + Vite + TypeScript.** Yaygın, sağlam ve hızlı araçlar; ileride galaksi uygulamasına taşımayı kolaylaştırır.
- **Animasyon aracı: Motion.** Apple'daki gibi yaylanma, sürükleyerek kapatma ve "kart büyüyüp ekrana dönüşme" geçişlerini en doğal yapan hazır araç (onayınla eklendi).
- **Klasör düzeni:** Kod `app/` içinde, Keto'nun kendisi `app/src/keto/` içinde toplu duruyor. Stiller de Keto'ya özel adlarla yazılıyor; galaksiye taşırken bu klasörü almak yeterli olacak.
- **Kayıt geçmişi (git) sadece Keto klasöründe.** Önceden tüm kullanıcı klasörün tek bir kayıt geçmişi gibi görünüyordu; Keto'nun geçmişi ona karışmasın diye ayrı açıldı.
- **Veriler ileride eşitlemeye hazır olacak.** Şimdilik veri sadece cihazda kalıyor; ama her harcamaya benzersiz bir kimlik ve "son değişiklik zamanı" eklenecek, böylece eşitleme sonradan eklenebilir.
