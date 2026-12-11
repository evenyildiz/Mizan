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

## 2026-12-11: Tasarım kimliği

- **Tüm renk, yazı, köşe ve boşluk değerleri tek dosyada** (`app/src/keto/design/tokens.css`). Bir rengi değiştirmek için sadece orayı değiştirmek yetiyor; açık ve koyu tema telefonun ayarına göre kendiliğinden geçiyor.
- **Yazı tipi: cihazın kendi yazı tipi.** iPhone'da ve Mac'te SF Pro, Windows'ta ona en yakın olan Segoe UI. Ek bir yazı tipi dosyası indirilmiyor, uygulama hafif kalıyor.
- **Yazı boyutları iOS'un kendi ölçekleriyle aynı** (büyük başlık 34, normal metin 17 vb.), böylece Apple uygulaması gibi hissettiriyor.
- **Tutarlarda rakamlar eşit genişlikte**, alt alta hizalı duruyor; büyük tutarda kuruş küçük yazılıyor.
- **İkonlar Keto için elle, sadece düz çizgi ve dairelerden çizildi.** Dışarıdan ikon paketi eklenmedi.
- **Logo mercek şekli koddan hesaplanıyor** (iki eşit dairenin kesişimi, 29° yükselen), elle çizilmiş eğri yok.

## 2026-12-11: Cam efekti ve animasyonlar

- **Cam efekti tarayıcının kendi bulanıklaştırmasıyla yapılıyor** (ek araç yok). Arkası bulanık ve hafif renkli, kenarda ince ışık, altında yumuşak gölge; dokununca parmağın değdiği yerden parlıyor. Cam desteklenmeyen tarayıcıda daha dolu bir zemine dönüyor, yazı yine okunuyor.
- **Arka plandaki renk lekeleri sadece renk geçişleriyle çiziliyor**, telefonu yormasın ve pili tüketmesin diye ağır bulanıklık kullanılmıyor.
- **Tüm hareketler 4 ortak "yay" ayarını kullanıyor** (`app/src/keto/design/motion.ts`), böylece her şey aynı fiziksel hisle hareket ediyor.
- **"Hareketi azalt" açıksa** arka plan duruyor ve animasyonlar sadeleşiyor.
- **Deneme ekranı** varsayılan sayfa, tasarım kiti adresin sonuna `#kit` eklenince açılıyor. Gerçek ekranlar gelince ikisi de sadece geliştirme için kalacak.

## 2026-12-11: Emojiler

- **Emojiler resim olarak gösteriliyor: Microsoft "Fluent Emoji" 3 boyutlu set** (MIT lisansı, `app/src/keto/assets/emoji/LICENSE.txt`). Apple'ın emoji çizimleri Apple'a ait ve başka uygulamada kullanılamadığı için, görünüşü onlara en yakın ve kullanımı serbest olan bu set seçildi; böylece iPhone'da da bilgisayarda da aynı görünüyor.
- Sadece kullanılan emojilerin resimleri ekli (her biri ~40 KB). Resmi olmayan bir emoji gelirse cihazın kendi emojisi gösteriliyor. Yeni kategori eklerken seçilecek emojiler ileride bu setten eklenecek.

## 2026-12-11: Kalıcı palet "Blush"

- **Beş palet denendi** (Summer Ocean Breeze, Vivid Nightfall, Contrast Pop, Earthy Tones, Blush); **Blush seçildi**. Değerleri `tokens.css`'e taşındı, diğer deneme dosyaları ve palet düğmesi silindi (gerekirse kayıt geçmişinden geri getirilebilir).
- Kategori renkleri Blush'a göre yeniden seçildi: birbirinden kolay ayrılan, pembe-mor zeminle uyumlu sakin tonlar; kırmızı ve yeşil yok.

## 2026-12-11: Sıvı cam (kırılma)

- **Cam artık kenarlarda arkadaki görüntüyü kırıyor** (Apple'ın Liquid Glass'ındaki mercek etkisi). Her cam parçası için şekline göre bir "bükme haritası" çiziliyor, tarayıcının kendi filtresi arkadaki görüntüyü bu haritaya göre büküyor. Ek araç yok (`app/src/keto/design/liquidGlass.ts`).
- **Sınır:** Bu kırılmayı şu an sadece Chrome/Edge tabanlı tarayıcılar destekliyor. iPhone'daki Safari desteklemiyor; orada otomatik olarak berrak/buzlu cam + kenar ışığı gösteriliyor. iPhone'da gerçek kırılma için ileride Keto'yu "yerel iPhone uygulaması"na çevirmek gerekir.

## 2026-12-11: Gider ekleme ekranı

- **Akış: tutar → kategoriye dokun → kaydedildi.** Ayrı bir "Kaydet" butonu yok; en sık iş en az dokunuşla bitsin diye. Tarih varsayılan olarak bugün, istenirse tarih ve not eklenir.
- **Tutarlar kuruş cinsinden tam sayı olarak tutuluyor** (245,50 TL = 24550). Böylece toplamalarda küsurat hatası olmaz.
- **Her harcamanın benzersiz kimliği ve oluşturulma/değişme zamanı var.** İleride eşitleme ve galaksi uygulamasına taşıma kolay olsun diye.
- **Veri işleri tek bir yerde** (`app/src/keto/data/`). Ekranlar veriye sadece buradan ulaşıyor; kalıcı kaydetme eklenince ekranlara dokunmak gerekmeyecek. Şimdilik veriler uygulama kapanınca siliniyor (sıradaki adım).

## 2026-12-11: Kategori ekleme ve harcama düzenleme

- **Kategori ekleme, gider ekleme panelinin içinde** (kategori sırasının sonundaki "Yeni"). Ad ve emoji seçiliyor, renk paletten otomatik geliyor. Kategoriler yana kayıyor, böylece kaç kategori olursa olsun panel uzamıyor.
- **Yeni kategori emojileri cihazın kendi emojisiyle gösteriliyor.** iPhone'da bu zaten iOS emojisi demek. Varsayılan 5 kategori ise her cihazda aynı görünen resimlerle duruyor.
- **Düzenleme için ayrı ekran yok:** listedeki harcamaya dokununca aynı panel o harcamanın bilgileriyle açılıyor. Burada kategoriye dokunmak kaydetmiyor, sadece seçiyor; değişiklik sağ üstteki "Kaydet" ile kaydediliyor (yanlışlıkla değişmesin diye).

## 2026-12-11: Kalıcı kayıt

- **Veriler tarayıcının cihazdaki kendi kayıt alanında (localStorage) duruyor**, her değişiklikte hemen kaydediliyor. İnternete hiçbir şey gitmiyor. Ek araç gerekmedi; Keto'nun veri miktarı (yıllarca harcama) bu alana rahatça sığıyor.
- **Kayıt tek bir anahtarda ("keto:data") ve sürüm numarasıyla tutuluyor.** Galaksi uygulamasına taşınınca karışmasın, yapı değişirse eski kayıt dönüştürülebilsin diye.
- **Kayıt bozulursa üzerine yazılmıyor:** önce ayrı bir yere yedekleniyor ve ekranda uyarı çıkıyor. Kaydetme başarısız olursa da (ör. yer kalmadı) uyarı çıkıyor.
- **Tarayıcıdan "bu verileri kendiliğinden silme" izni isteniyor.** iPhone'da Safari, ana ekrana eklenmemiş sitelerin verilerini uzun süre girilmezse silebiliyor. Bu yüzden iPhone'da Keto'yu ana ekrana eklemek (Aşama 4) ve düzenli yedek almak (Aşama 3) önemli.
- **Örnek harcamalar kaldırıldı;** uygulama boş başlıyor.

## 2026-12-11: Ana ekran

- **Deneme ekranı gerçek ana ekrana dönüştü** (`app/src/keto/features/home/`). Deneme notları kaldırıldı. Tasarım kiti geliştirme için duruyor; adresin sonuna `#kit` yazınca açılıyor.
- **Geçmiş ve Ayarlar sekmeleri şimdilik "yakında" gösteriyor**; Aşama 3'te yapılacaklar.
- **Tema seçimi (otomatik/açık/koyu) de cihazda saklanıyor**, ayrı bir anahtarda ("keto:tema") ki harcama verisiyle karışmasın.

## 2026-12-11: Kategori dağılımı

- **Aylık özet hesabı tek bir yerde** (`app/src/keto/data/summary.ts`): toplam, günlük ortalama, kategori payları. Ana ekran, kategori detayı ve ileride Geçmiş ekranı aynı sonucu gösterir.
- **İki görünüm: çubuk ve halka.** Başlığın yanındaki yazısız iki ikonlu düğmeyle geçiliyor; seçim cihazda ayrı bir anahtarda ("keto:grafik") hatırlanıyor. Halka ek araç olmadan, düz SVG daire parçalarıyla çiziliyor.
- **Sıralama Ekran Süresi gibi:** en çok harcanan en üstte, yüzdesiyle; harcama olmayan kategoriler sönük ve en altta. Sıra değişince satırlar kayarak yer değiştiriyor.
- **Önceki aylar:** ay kartındaki oklarla veya kartı yana kaydırarak. En eski harcamanın ayından geriye ve bu aydan ileriye gidilmiyor. Geçmiş aylarda günlük ortalama ayın tüm günlerine bölünüyor.
- **Kategori detayı ayrı bir sayfa değil, satırın büyümesi:** satır kırpılarak tam ekrana açılıyor, kapanınca satırın o anki yerine geri küçülüyor. İçindeki harcamaya dokununca aynı düzenleme paneli açılıyor.

## 2026-12-11: Geçmiş ekranı ve silme

- **Geçmiş: üstte ay sütunları, altta seçili ayın listesi** (`app/src/keto/features/history/`). Her ay bir dikey sütun, boyu o ayın toplamı; grafik yana kayıyor ve açılışta bu ayı gösteriyor. En az 6 ay görünüyor ki yeni başlayınca boş durmasın. Liste gün gün gruplu, her günün toplamı yanında.
- **Sola kaydırınca hemen silme, onay sorusu yok.** Yanlışlıkla silmeye karşı 5 saniye "Geri al" çıkıyor; geri alınan harcama kimliği ve tarihleriyle olduğu gibi geri geliyor. Kaydırarak silme Geçmiş'te, ana ekrandaki son harcamalarda ve kategori detayında aynı parçayla çalışıyor (`design/SwipeRow.tsx`).
- **Düzenleme panelinde "Harcamayı sil" düğmesi** de var; o da aynı şekilde hemen siler ve "Geri al" gösterir.

## 2026-12-11: Kategori rengi ve renkli ay sütunları

- **Yeni kategoride renk seçilebiliyor.** 14 hazır renk (Blush'la uyumlu sakin tonlar, `palettes.ts` içinde `COLOR_CHOICES`) ve sondaki "+" ile cihazın kendi renk seçicisinden istenen her renk. Varsayılan olarak henüz kullanılmamış ilk renk seçili geliyor. Var olan kategorilerin rengini değiştirmek Ayarlar adımında gelecek.
- **Geçmiş'teki ay sütunları kategorilere göre renkli parçalara bölünüyor**; her parçanın boyu o kategorinin o aydaki payı kadar. Kategori sırası her ayda aynı (alttan üste), aylar kolayca karşılaştırılsın diye. Kartın sağ üstündeki yazısız düğmeyle kapatılıp açılıyor; seçim cihazda ayrı bir anahtarda ("keto:gecmis-renk") hatırlanıyor.

## 2026-12-11: Ayarlar

- **Ayarlar, Ayarlar uygulaması gibi gruplu listeler** (`app/src/keto/features/settings/`): Kategoriler, Para birimi, Görünüm (tema). Yedek alma bir sonraki adımda buraya eklenecek.
- **Kategori formu tek parça** (`features/categories/CategoryForm.tsx`): ad, renk, emoji. Harcama eklerken "Yeni"de ve Ayarlar'da aynısı kullanılıyor.
- **Harcaması olan kategori silinemez** (senin seçimin); son kalan kategori de silinemez. Silinebilen kategori hemen silinir, 5 saniye "Geri al" çıkar ve eski sırasına geri döner. Bu kural veri deposunun içinde de kontrol ediliyor, yani bir hata olsa bile harcamalı kategori silinmiyor.
- **Tek para birimi** (₺, €, $, £). Seçim kaydın içinde "ayarlar" olarak tutuluyor, yedekle birlikte taşınacak. Değiştirince tutarlar yeni simgeyle gösteriliyor, kur çevirisi yok. Eski kayıtlar sorunsuz açılıyor (ayar yoksa ₺).
- **İleride harcama başına para birimi kolay olsun diye** her harcama kendi para birimini ayrıca kaydetmeye devam ediyor (yeni harcamalar o anki ayarın para birimiyle). Para birimini değiştirmek eski harcamaların bu bilgisini değiştirmiyor.

## 2026-12-11: Yedek al / geri yükle

- **Yedek tek bir CSV dosyası** (`app/src/keto/data/backup.ts`), adı `keto-yedek-YYYY-AA-GG.csv`. Excel ayrı bir araç gerektirmeden açıyor: Türkçe harfler bozulmasın diye başında UTF-8 işareti var, ayraç ";", tutarlar "245,50" gibi. Soldaki sütunlar okunaklı (Tarih, Tutar, Para birimi, Kategori, Not); geri yükleme için gerekenler (Tür, Emoji, Renk, kimlikler, zamanlar) sağdaki sütunlarda. Kategoriler ve para birimi ayarı da ayrı satırlar olarak aynı dosyada.
- **Okurken esnek:** Excel'de açılıp virgül/sekme ayraçlı kaydedilmiş dosyalar, "1.234,50" / "1,234.50" gibi tutarlar, "10.12.2026" gibi tarihler, kimliği olmayan (elle eklenmiş) satırlar ve bilinmeyen kategoriler de kabul ediliyor. Okunamayan satırlar atlanıp sayısı gösteriliyor. Not "=" gibi bir işaretle başlıyorsa Excel onu formül sanmasın diye başına ' konuyor, geri okurken kaldırılıyor.
- **Telefonda paylaşma menüsü, bilgisayarda indirme.** iPhone'da "Dosyalar'a Kaydet" veya mesajla gönderme seçilebiliyor. Son yedeğin tarihi cihazda ayrı bir anahtarda ("keto:son-yedek") tutuluyor ve Ayarlar'da gösteriliyor.
- **Geri yüklerken her seferinde soruluyor** (senin seçimin): "Birleştir" aynı kimlikli harcamaları tekrar eklemiyor, hiçbir şey silmiyor, aynı adlı kategorileri birleştiriyor, mevcut para birimini koruyor. "Tamamen değiştir" her şeyi yedektekiyle değiştiriyor. İkisinde de önce mevcut hal cihazda ayrı bir anahtara ("keto:onceki-hal") kopyalanıyor ve 5 saniye "Geri al" çıkıyor.
- **Açılan paneller artık hep en üst katmanda açılıyor** (`design/Sheet.tsx`). Ayarlar'daki cam kartların içinden açılan paneller kartın içine sıkışıyordu.

## 2026-12-11: Telefonda ana ekrana eklenebilme

- **Uygulama ikonu: "Böğürtlen"** (senin seçimin): koyu böğürtlen zemin, beyaz-pembe cam mercek. Mercek yine iki eşit dairenin kesişimi (29°). Ana kaynak `app/public/icon.svg`; iPhone (180 px), Android (192, 512 px) resimleri bu çizimden bilgisayardaki tarayıcıyla bir kez üretildi, ek araç kurulmadı. Telefonlar köşeleri kendisi yuvarladığı için ikon tam kare; tarayıcı sekmesi için köşeleri yuvarlatılmış `favicon.svg`.
- **Uygulama bilgileri** `app/public/manifest.webmanifest` içinde: ad, ikonlar, açılış rengi, tam ekran açılma.
- **İnternetsiz çalışma: ek araç olmadan, kendi yazdığımız küçük bir yardımcı** (`src/keto/pwa/`). Yapım sırasında o sürümün tüm dosyalarının listesi çıkarılıp telefona kaydediliyor; internet yokken Keto bu kopyadan açılıyor. Sayfanın kendisi önce internetten deneniyor (güncel kalsın diye). Harcama verilerine dokunmuyor. Yeni sürüm internete bağlıyken açılınca kendiliğinden devreye giriyor. Geliştirme sırasında kapalı.
- **Adresler göreli** (`base: "./"`), Keto hangi adreste yayınlanırsa (ör. `kullanici.github.io/keto/`) orada çalışıyor.
- **Yayın yeri: GitHub Pages** (senin seçimin), ücretsiz. `main`'e her gönderimde uygulama GitHub'da yapılıp yayınlanıyor (`.github/workflows/yayinla.yml`). Adımlar `docs/yayinlama.md` içinde.
- **Dikkat:** GitHub Pages ücretsiz sürümde açık depo istiyor; açık olan kod, belgeler ve kayıt geçmişi. Kayıt geçmişinde kayıtları yapanın e-posta adresi de görünür.

## mizan kimliğine geçiş (12 Aralık 2026)
- **Görünüş tek yerden değişti:** renkler, cam, gölge ve yazı tipleri `design/tokens.css` içinde yeniden yazıldı; ekranların kendisine neredeyse dokunulmadı.
- **Yazı tipleri uygulamanın içinde** (`design/fonts/`, Fraunces ve Plus Jakarta Sans, sadece Latin ve Türkçe harfler, toplam ~115 KB). Google'dan anlık yüklemek yerine bunu seçtim (senin seçimin): internetsiz de çalışır, açılışta hiçbir yere bağlanılmaz. İkisi de serbest lisanslı (SIL Open Font License).
- **Verilerin yeri ve adı değişmedi:** kayıtlar hâlâ `keto:data` adıyla duruyor; adı değiştirmek eski kayıtları "kaybetmek" demek olurdu. Kod klasörü de `src/keto/` olarak kaldı (görünmüyor, taşınabilirliği bozmuyor).
- **Hazır kategorilerin eski renkleri** açılışta yeni kimliğin renklerine geçiyor; elle seçtiğin renklere dokunulmuyor.
- **Yedek dosyasının adı** artık `mizan-yedek-YYYY-AA-GG.csv`; eski `keto-yedek` dosyaları da aynen geri yüklenebiliyor (dosyanın adına değil içine bakılıyor).
- **Alt boşluk:** sayfanın altına telefonun alt çentiği + 124px boşluk eklendi, menü son kartın üstüne binmiyor.
- **Logo `logo-cam.svg` oldu** (başlıkta Kemer & Nokta yanlışlıkla kullanılmıştı); resim olarak yükleniyor, ikonla aynı dosya.
- **Hazır kategori renkleri senin paletin** (Watermelon, Dusty Grape, Grey Olive, Pastel Petal, Soft Blush). Önceki iki sürümün hazır renklerini taşıyan kategoriler kendiliğinden yeni renge geçiyor.
- **Açılış videosu: tek video (`acilis.mp4`), ekranı dolduracak şekilde.** Saydam `.webm` iPhone'da saydam oynamadığı için kullanmadım; 83 MB'lık `.mov` çok büyük. Video internetsiz çalışma kopyasına alınmıyor (iPhone videoyu parça parça istiyor, kopyadan oynatmak sorun çıkarabilir); internet yoksa açılış ekranı atlanıp uygulama hemen açılıyor.
- **"mizan nedir, nasıl çalışır?" sayfası** (Ayarlar → Hakkında): çevrene tek tek anlatmak yerine gösterebileceğin tanıtım; verilerin nerede durduğu, internetsiz çalışma, telefona ekleme ve verileri koruma. Altında "mizan'ı paylaş" telefonun paylaş penceresini açar (yoksa adresi kopyalar).
- **GitHub sayfası vitrini:** depoya logolu, ekran görüntülü bir tanıtım (`README.md`, görseller `.github/gorseller/`) eklendi. Ekran görüntüleri örnek verilerle çekildi, senin harcamaların değil.
- **Sadece bu bilgisayarda kalan dosyalar:** `Keto-ac.bat`, `BENI-OKU.md`, `referanslar/`, `.claude/` artık GitHub'a gönderilmiyor (`.gitignore`); bilgisayarında aynen duruyorlar. Not: bunlar artık kayıt geçmişine de girmiyor, o yüzden değişiklikleri geri alınamaz.

