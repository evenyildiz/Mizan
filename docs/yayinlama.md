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

## Kendi alan adın (ör. mizan.app)
GitHub'ın ücretsiz yayını aynen devam eder; sadece adres güzelleşir.

**Sen yaparsın:**
1. Bir alan adı satın al (yılda ~10–20 $). Önerim **Cloudflare** (alan adını maliyet fiyatına satar,
   yönetimi de kolay); Namecheap veya GoDaddy de olur. Ödemeyi sen yaparsın.
2. Aldığın adı Claude'a söyle.

**Sonra birlikte (Claude adım adım anlatır):**
1. Alan adının ayarlarına (DNS) dört satır eklenir: adresin GitHub'ı göstermesi için
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   ve `www` için `evenyildiz.github.io`.
2. GitHub'da depo **Settings → Pages → Custom domain** kutusuna alan adı yazılır,
   sonra **Enforce HTTPS** işaretlenir (kilit simgesi için; birkaç dakika–birkaç saat sürebilir).
3. Claude uygulamadaki paylaşım adresini yeni adla değiştirip gönderir.

**Dikkat:** Adres değişince telefon mizan'ı yeni bir uygulama sanar ve boş açılır.
Geçiş: eski mizan'da **Yedek al** → yeni adresi Safari'de aç, ana ekrana ekle →
**Yedekten geri yükle** → eski ikonu ancak bundan sonra sil.
