# mizan tasarım kimliği

> 12 Aralık 2026: Keto, **mizan** markasına dönüştü (slogan: "Hesabın hülasası."). Aşağıdaki
> "Renkler", "Yazı tipleri" ve "Logo" bölümleri yeni kimliğe göre. Diğer bölümler (cam, hareket, düzen) aynen geçerli.

> Bu dosyadaki kurallar TÜM ekranlarda geçerli.
> [köşeli parantez] olan yerleri istersen doldur, boş bırakırsan Claude Code sana seçenek sunar.

## Keto'nun hikayesi
İsim Antik Yunancadaki κῆτος (kētos) kelimesinden geliyor: "büyük deniz canlısı". Mitolojide
Keto (Κητώ) derin denizlerin tanrıçası. Balinaları ve yunusları kapsayan bilimsel grubun adı
(Cetacea) da buradan geliyor. Keto'nun ruhu **orka**: sakin, zeki ve güçlü.

Tasarımın her parçası bu hikayeye bağlı:
- Lacivert #003049 → derin okyanus
- Cam efekti → suyun yüzeyi
- Akışkan animasyonlar → suyun içindeki hareket

Bu temayı küçük detaylarda da kullan ama abartma, uygulama "deniz temalı" bir oyuncak gibi
görünmemeli. Örnekler: yeni harcama eklenince çok hafif bir su dalgalanması, boş ekranlarda
ince bir dalga çizgisi.

## Ana fikir
Keto, Apple'ın iOS ve macOS tasarım dilinde, sanki Apple'ın kendi uygulamasıymış gibi hissettirmeli.
Apple Human Interface Guidelines'a uy. Keto'yu Apple'dan ayıran imza ise derin lacivert rengi
ve iOS 26'daki "Liquid Glass" cam efekti olmalı.

**Bu uygulamada en önemli iki şey animasyonlar ve cam efekti.**
Bunlar sonradan eklenecek süs değil, tasarımın kalbi. Her ekranı bunları düşünerek kur.

## Ruh hali
Sakin, rafine, akışkan, derin, kaliteli hissettiren.

## Asla olmasın
- Android veya sıradan web sitesi görünümü
- Kalabalık ekranlar, gereksiz süsler
- Sert gölgeler, keskin köşeler
- Aniden beliren veya kaybolan, yani animasyonsuz geçişler
- Kırmızı ve yeşil vurgular (bunları ileride uyarılar için saklıyoruz)

## Renkler
**Kimlik: "Sedef & Lâl Mürdümü" + Mat Pirinç vurgu** (karar: 12 Aralık 2026; önceki "Blush" paletinin yerine)
- **Tema:** açık ve koyu, telefonun ayarına göre otomatik değişsin
- **Açık tema:** zemin `#FDF4F8` → `#F4E3ED` geçişi. Ana marka rengi lâl mürdümü `#4A253D`
  (koyusu `#3B1B30`, yumuşağı `#643B54`). Vurgu mat pirinç `#D9B382` (açık varak `#E7CCA6`).
  Ana metin `#381B2E`, ikincil metin `#7A6572`, pasif yazı ve kuruşlar `#A895A0`, ince ayırıcı mürdümün %8'i.
- **Koyu tema ("Gece Mürdümü"):** zemin `#1C0F17` → `#281521`, ana metin `#F8EDF3`, ikincil `#B59EAC`,
  vurgu pirinç `#D9B382`.
- **Özet kartı:** her iki temada mürdüm geçişi (`#643B54` → `#4A253D` → `#3B1B30`), çerçevesi pirinç,
  alttaki çubuk pirinç (`#D9B382` → `#E7CCA6`); kategorilerin payları pirincin koyudan açığa tonlarıyla.
- **Kategori renkleri (mat, toprak tonları):** Yemek `#B86B52`, Ulaşım `#56738E`, Ev `#5E8371`,
  Eğlence `#A5527C`, Diğer `#857780`; yeni kategoriler için `#C48B45`, `#6E5A8A`, `#7E8B5A`.
- **Durum renkleri:** bütçe içi `#4E7D67`, uyarı `#C48B45`, aşım ve silme `#B24A5B`.

## Cam efekti (Liquid Glass)
iOS 26'daki yeni cam tasarımını mümkün olduğunca yakından taklit et:
- Alt menü, üst başlık, butonlar ve açılan paneller cam gibi olsun:
  arkası bulanık ve hafif renkli görünsün, kenarlarında ince bir ışık yansıması olsun.
- Cam, içeriğin üstünde yüzen ayrı bir katman gibi hissettirsin.
- Cam ancak arkasında bir şey varsa güzel görünür. Bu yüzden:
  - Liste kaydırıldığında içerik camın altından akarak geçsin.
  - Arka planda lacivert tonlarında çok hafif, yavaş hareket eden renk lekeleri olsun,
    böylece cam boş zeminde bile canlı görünsün.
- Camın üstündeki yazılar her zaman rahat okunmalı.
- Cama dokununca hafifçe büyüyüp parlasın, iOS 26'daki gibi.

## Animasyonlar
Apple'daki gibi her hareket fiziksel ve doğal hissettirsin:
- **Yaylanma:** Hareketler sabit hızda değil, yay gibi esneyerek dursun (iOS'taki spring animasyonları).
- **Dokunma tepkisi:** Her butona ve karta basınca hafifçe içeri çöksün, bırakınca geri yaylansın.
- **Ekranlar arası geçiş:** Bir karta dokununca o kart büyüyerek detay ekranına dönüşsün.
  Ekran birden değişmesin, aynı nesne genişliyormuş gibi olsun.
- **Ekleme paneli:** Aşağıdan yaylanarak gelsin, aşağı sürükleyerek kapatılabilsin (iOS sheet'leri gibi).
- **Rakamlar:** Toplam tutar değişince rakamlar kayarak yeni değere dönsün, birden değişmesin.
- **Grafik:** Ekran açılınca kategori çubukları soldan sağa yumuşakça dolsun.
- **Liste:** Yeni harcama eklenince listeye yumuşakça kayarak girsin. Silinen satır kaybolurken
  diğerleri kayarak boşluğu kapatsın. Sola kaydırarak silme, iOS'taki gibi.
- **Hız:** Animasyonlar hızlı ama aceleci değil. Hiçbiri beni bekletmemeli.
- **Erişilebilirlik:** Telefonda "Hareketi azalt" ayarı açıksa animasyonlar sadeleşsin.

## Yazı tipleri
- **Logo ("mizan"):** Fraunces, kalınlık 600, harf arası biraz sıkı (-0.025em).
- **Arayüz ve rakamlar:** Plus Jakarta Sans. Rakamlar her yerde alt alta hizalı (eşit genişlikte).
- İki yazı tipi de uygulamanın içinde duruyor; internetsiz çalışır, hiçbir yere bağlanmaz.
- Para tutarları büyük ve net, Cüzdan uygulamasındaki gibi.

## Detaylar
- **Köşeler:** iOS gibi yumuşak yuvarlak
- **Boşluk:** bol, ferah
- **Gölge:** yumuşak, geniş ve hafif (2. referanstaki gibi); asla sert değil. Derinliği cam ve katmanlar versin
- **Listeler:** Ayarlar uygulamasındaki gibi gruplanmış satırlar
- **İkonlar:** ince çizgili, SF Symbols tarzı
- **Kategori simgeleri:** emojiler, arka plansız. Her cihazda aynı görünsün diye Microsoft'un 3 boyutlu
  "Fluent Emoji" setinden resimler (Apple emojilerine en yakın, kullanımı serbest). (karar: 11 Aralık 2026)

## Logo
**İşaret: "Kemer & Nokta"** (karar: 12 Aralık 2026; önceki "Mercek"in yerine). Mürdüm, yuvarlak köşeli kare
içinde iki kemer (m harfi) ve üstünde pirinç, eğik kare bir ölçü noktası; ince pirinç çerçeve. Terazi yok.
- Başlıkta sol üstte işaret, yanında Fraunces ile "mizan", hemen altında "Hesabın hülasası." (11.5px, ikincil renk).
- Tarayıcı sekmesi ikonu: Kemer & Nokta (`app/public/favicon.svg`).
- **Telefon ana ekranı ikonu:** camsı yuvarlak "logo-cam" (mürdüm gövde, pirinç halka, beyaz rûmî yaprak,
  pirinç ölçü noktası), sedef zemin üzerinde (`app/public/icon.svg`; senin seçimin).
- Asıl dosyalar masaüstündeki `Mizan Kimlik` klasöründe.

**Açılış animasyonu:** klasörde hazır video var (`acilis-camsi.mp4` / `acilis-camsi-seffaf.webm`, 4,6 saniye).
Henüz uygulamaya eklenmedi; nasıl ekleneceğine birlikte karar verilecek. Eski kural geçerli: açılış kısa olmalı,
beni bekletmemeli.

## Referanslar
- 1.referansın arkadaki noktalı yuvarlak cismi sevdim ve genel ahengi
-2.de sadelik ve gölge efektlerini 
3.de ise animasyonlar ve cam efektini beğendim (ama cam fazla saydam olmuş)
-iOS 26 cam efekti: [ekran görüntüsü, örneğin alt menü, Kontrol Merkezi]
- Cüzdan uygulaması: işlem listesi, büyük tutarlar
- Ekran Süresi: kategori dağılım grafiği
- Ayarlar: gruplanmış listeler
- [...]

> Animasyonları ekran görüntüsüyle anlatmak zor. Beğendiğin bir animasyon varsa
> ekran kaydı al ve buraya ne olduğunu yaz. Örnek: "Fotoğraflar'da bir fotoğrafa
> dokununca büyüyerek açılması".
