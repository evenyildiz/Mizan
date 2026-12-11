# Keto tasarım kimliği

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
- **Tema:** açık ve koyu, telefonun ayarına göre otomatik değişsin
- **Vurgu rengi (Keto'nun imzası):**
  - Açık temada: `#003049` derin lacivert
  - Koyu temada: `#5FA8D3` aynı tonun açık hali (çünkü #003049 siyah zeminde kaybolur)
  - Koyu temada `#003049` arka planda, camın arkasındaki derin renk tonu olarak kullanılabilir
- **Arka planlar:** iOS'un sistem renkleri (açıkta açık gri, koyuda tam siyah)
- **Genel palet (karar: 11 Aralık 2026): "Summer Ocean Breeze"**: `#E63946` çilek kırmızısı, `#F1FAEE` köpük,
  `#A8DADC` buzlu mavi, `#457B9D` çelik mavisi, `#1D3557` gece mavisi.
  - Kullanım: açık temada zemin köpük, vurgu gece mavisi; koyu temada zemin siyah, vurgu buzlu mavi.
  - "Bu ay" kartı gece mavisinden kırmızıya geçer. Kırmızı başka yerde sadece silme ve uyarılarda.
    (Bu, aşağıdaki "kırmızı vurgu olmasın" kuralının tek bilinçli istisnası.)
- **Kategori renkleri:** paletten türetilmiş sakin tonlar: Yemek `#F4A261`, Ulaşım `#457B9D`, Ev `#7FC4C6`,
  Eğlence `#D98CA0`, Diğer `#8D99AE`; yeni kategoriler için `#E9C46A`, `#6C7FC4`, `#B39CD0`.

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
- Apple cihazlarda sistemin kendi yazı tipi (SF Pro), diğer cihazlarda ona en yakın olan.
- iOS'taki gibi büyük, kalın sayfa başlıkları. Kaydırınca küçülüp üst cama yerleşsin.
- Para tutarları büyük ve net, Cüzdan uygulamasındaki gibi. Rakamlar alt alta hizalı dursun.

## Detaylar
- **Köşeler:** iOS gibi yumuşak yuvarlak
- **Boşluk:** bol, ferah
- **Gölge:** yumuşak, geniş ve hafif (2. referanstaki gibi); asla sert değil. Derinliği cam ve katmanlar versin
- **Listeler:** Ayarlar uygulamasındaki gibi gruplanmış satırlar
- **İkonlar:** ince çizgili, SF Symbols tarzı
- **Kategori simgeleri:** emojiler, arka plansız. Her cihazda aynı görünsün diye Microsoft'un 3 boyutlu
  "Fluent Emoji" setinden resimler (Apple emojilerine en yakın, kullanımı serbest). (karar: 11 Aralık 2026)

## Logo
Seçilen yön: **"Mercek"**, yani orkanın gözünün arkasındaki beyaz lekenin geometrik hali.
Hazır deneme: `referanslar/logo-mercek.html` (tarayıcıda aç). Son hali bunun inceltilmiş versiyonu olacak.

**Şeklin kuralı (en önemlisi):**
- Mercek, aynı yarıçaptaki **iki dairenin kesişiminden** oluşuyor. Elle çizilmiş eğri yok.
  Sol alttan sağ üste doğru hafifçe yükselir (yaklaşık 30 derece).
- Rastgele, organik, "yapay zeka çizimi gibi" duran hiçbir eğri kullanma. Her çizgi
  geometriden gelmeli: tam daireler, daire parçaları, düz çizgiler.

**Uygulama ikonu (iOS 26 cam tarzı):**
- Zemin düz renk değil, derinlikli: sol üstte açık mavi ışık (#0E5A84 civarı), ortada #003049,
  altta neredeyse siyah lacivert.
- Mercek yarı saydam, buzlu cam gibi: üstte neredeyse beyaz, aşağı doğru hafif mavimsi ve saydam.
- Merceğin kenarında ince bir ışık yansıması, altında sembolü öne çıkaran yumuşak bir gölge var.
- İkonun kenarında çok ince, açık bir çerçeve çizgisi.
- Eski iOS'taki gibi ikonun üstüne parlak yansıma YOK. Parlaklık sadece kenarlarda.
- Ana ekran boyutunda (yaklaşık 60 piksel) net okunmalı.

**Yazı logo (uygulamanın içi):**
- Küçük harflerle, sistem yazı tipinde (SF Pro), kalın "keto".
- Yanında küçük mercek sembolü **olacak** (karar: 11 Aralık 2026).
- Açılış ekranında ve ana sayfanın başlığında kullanılır.

**Logo animasyonu:** Uygulama açılırken iki daire yayı birbirine doğru kayar, kesiştikleri yerde
cam mercek belirir ve hafifçe parlar. Kısa olmalı (1 saniyeden az), beni bekletmemeli.

> Claude Code: denemedeki ikonu temel al, oranları ve cam detaylarını inceltip
> 2-3 küçük varyasyon göster, ben seçeyim.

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
