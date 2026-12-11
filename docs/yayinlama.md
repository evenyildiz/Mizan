# mizan'ı iPhone'a kurmak (GitHub Pages)

**Adres:** https://evenyildiz.github.io/Mizan/ · **Depo:** https://github.com/evenyildiz/Mizan

mizan internette bir adreste durur, iPhone'da Safari ile açılıp ana ekrana eklenir.
**Sadece uygulamanın kendisi** internette durur. Harcamaların yine sadece telefonunda kalır,
hiçbir yere gönderilmez.

## Bir kerelik hazırlık (sen yaparsın)
1. https://github.com adresinde bir hesap aç (yoksa).
2. Sağ üstteki **+** → **New repository**:
   - Ad: `mizan`
   - **Public** seç (GitHub Pages ücretsiz sürümde açık depo ister; açık olan sadece kod, verilerin değil)
   - README, .gitignore gibi kutuları **işaretleme** (depo boş olsun)
3. Depoda **Settings → Pages → Build and deployment → Source: GitHub Actions** seç.
4. Depo adresini (ör. `https://github.com/kullaniciadin/mizan`) Claude'a ver. Kodu Claude gönderir;
   ilk seferde Windows bir GitHub giriş penceresi açar, girişi sen yaparsın.

## Sonrası (kendiliğinden)
- Her gönderimden birkaç dakika sonra mizan şu adreste güncellenir:
  `https://kullaniciadin.github.io/mizan/`
- Depodaki **Actions** sekmesinde yeşil tik = yayın tamam.

## iPhone'a ekleme
1. iPhone'da **Safari** ile adresi aç (Chrome değil, Safari).
2. Alttaki **Paylaş** düğmesi → **Ana Ekrana Ekle** → **Ekle**.
3. Artık mizan ana ekranda uygulama gibi açılır, internet olmadan da çalışır.

## Verilerini taşımak
Telefondaki mizan boş başlar (bilgisayardaki mizan'dan ayrıdır).
Bilgisayardaki verileri taşımak için: bilgisayarda **Ayarlar → Yedek al** → dosyayı telefona gönder
(AirDrop, e-posta, mesaj) → telefonda **Ayarlar → Yedekten geri yükle**.

## Güncellemeler
Yeni bir sürüm yayınlanınca telefondaki mizan, internete bağlıyken açıldığında onu kendiliğinden alır.
Bazen değişikliği görmek için uygulamayı bir kez tamamen kapatıp açmak gerekir.
