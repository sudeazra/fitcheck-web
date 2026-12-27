NOTICE: 4.HAFTA VIDEOSU AKSILIKLERDEN DOLAYI 22KASIM 23.59'DA YUKLENEMEYIP 23 KASIM TARIHINDE YUKLENDI 
ama commitler ve yapılanların heps 22 kasımda tamamlandı. commit geçmişinden bakılabilir.

# FitCheck

Küçük bir arkadaş grubunun günlük kombinlerini paylaştığı, birbirinin kombinine
yorum yaptığı ve her gün en beğenilen kombini oyladığı bir web sitesi.
BLM2537 Ağ Tabanlı Programlamaya Giriş dersi dönem projesi.
HTML, CSS ve JavaScript ile yapılmıştır. Veriler tarayıcının localStorage'ında saklanır.
Sunucu, veritabanı veya kurulum gerektirmez.

## Nasıl çalıştırılır
1. Depoyu indirin (Code → Download ZIP) veya `git clone` ile klonlayın.
2. Klasörü VS Code ile açın.
3. `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçin.
   (Live Server yoksa `index.html`'e çift tıklayarak da açılabilir.)

## Sayfalar
| Sayfa | İçerik |
|---|---|
| `index.html` | Giriş formu, uygulama tanıtımı |
| `feed.html` | Kombin paylaşma formu, bugünün sıralaması tablosu, bugünün kombinleri (oy, yorum) |
| `profile.html` | Profil bilgileri, istatistikler (paylaşım ve kazanma sayısı), kullanıcının bugünkü kombinleri |
| `history.html` | Kullanıcı seçimi, tarihe göre geçmiş kombinler, yorumlar, günün kazananı rozeti |

## Klasör yapısı
- `style.css` — bütün sayfaların ortak stil dosyası
- `seed.js` — başlangıç (örnek) verisi: 10 demo kullanıcı, kombinler, yorumlar ve oylar
- `storage.js` — veri katmanı: localStorage işlemleri, oturum ve günün sıralamasının hesaplanması
- `login.js` — giriş formu doğrulaması
- `session.js` — giriş kontrolü ve çıkış (akış, profil, geçmiş sayfaları)
- `feed.js` — akış sayfası: bugünün kombin kartlarını verilerden oluşturur; yorumlar (ekleme, silme, yanıtlama); kombin paylaşma (fotoğraf kontrolü ve önizleme); kendi kombinini düzenleme ve silme; oy verme ve bugünün sıralaması tablosu
- `profile.js` — profil sayfası: profil bilgileri, paylaşım ve kazanma sayısı, bugünkü kombinler
- `history.js` — geçmiş sayfası: seçilen kullanıcının eski kombinleri (tarihe göre) ve günün kazananı rozeti
- `images/sample-fits/` — örnek kombin fotoğrafları (kullanıcı N'in kombinleri: sampleN, sampleN1, sampleN2 …)
- `images/sample-profilepic/` — profil fotoğrafları (pfp1 … pfp10)
- `images/apple.png` — site ikonu (favicon)
- `images/logo.png` — sayfaların başlığındaki logo
- `images/stickers/` — geniş ekranda sayfanın iki yanında görünen süsler

## Demo kullanıcıları
sude, gece, zeynep, bahar, cevat, eylul, derin, ruya, oyku, peri
Şifreler: kullanıcı adı + 123 (ör. sude → sude123).

## Notlar
- Şifreler yalnızca demo içindir, gerçek şifre değildir.
- Veriler tarayıcıya özeldir; farklı tarayıcı veya cihazda veriler görünmez.
  Aynı tarayıcıda farklı kullanıcılarla giriş-çıkış yapılarak kullanılır.
- Örnek veriler (seed.js) site ilk açıldığında localStorage'a kopyalanır.
Örnek veriye dönmek için tarayıcının geliştirici araçlarında Application → Local Storage → Clear yapılabilir.
- Akış, sıralama tablosu, profil ve geçmiş sayfalarının hepsi localStorage'daki verilerden JavaScript ile oluşturulur.
- Yüklenen fotoğraflar localStorage'da metne dönüştürülerek saklanır. Fotoğraf en fazla 500 KB olabilir; tarayıcının alanı sınırlı olduğu için birkaç fotoğraftan sonra yer dolabilir (Clear ile sıfırlanır).

## Haftalık İlerleme

### Hafta 1 
- Yapılanlar: GitHub deposu ve klasör yapısı, örnek görseller, favicon, `index.html`, `feed.html` (kazananlar tablosu dahil)
- Öğrenilenler: semantik HTML, form-label-input ilişkisi, tablo

### Hafta 2 
- Yapılanlar: `profile.html`, fotoğrafların kullanıcılarla eşleştirilmesi, `.gitignore`, README
- Öğrenilenler: textarea, article kartları, Git commit düzeni

### Hafta 3 
- Yapılanlar: `history.html` yazıldı (kullanıcı seçimi, tarihe göre gruplanmış geçmiş kombinler, "Günün kazananı" rozeti, sadece okunur yorumlar); böylece 4 sayfa tamamlandı. Harici `style.css` oluşturulup bütün sayfalara bağlandı: renk paleti (CSS değişkenleri), yazı tipleri, kutu modeli ile kart görünümü ve kartlar arası boşluk. Ortak menü Flexbox ile yatay hale getirildi.
- Düzeltmeler: profil sayfasındaki yorum bölümü hatası ve Sil butonunun yeri düzeltildi, streak kaldırılıp yerine toplam paylaşılan kombin sayısı eklendi, footer'lar ortaklaştırıldı, kartlar arasındaki `<hr>` çizgileri kaldırıldı.
Akıştaki "dünün kazananları" tablosu, oy verildiğinde anında değişsin diye "Bugünün sıralaması" oldu; tabloya kombin fotoğrafı sütunu eklendi. Günün kesin kazananı geçmiş sayfasında rozetle görünüyor.
- Öğrenilenler: `select`/`option`, CSS seçicileri, CSS değişkenleri, kutu modeli (margin, border, padding), Flexbox.

### Hafta 4
- Yapılanlar: Akıştaki kombin kartı başlığı ve profil bilgisi Flexbox ile düzenlendi; profil sayfasındaki bölümler kart görünümüne alındı; geçmiş sayfasında günler Grid ile iki sütuna dizildi; "Bugünün sıralaması" tablosuna stil verildi; medya sorgularıyla telefon görünümü düzenlendi (geçmiş tek sütun, başlık küçülüyor, form alanları ekrandan taşmıyor). JavaScript başlangıcı: 10 demo kullanıcının bilgileri `seed.js` dosyasında tanımlandı ve giriş sayfasına bağlandı.
- Plandan sapma: giriş formu doğrulaması ve oturum açma/kapatma 5. haftaya kaydırıldı.
- Öğrenilenler: Flexbox hizalama (`align-items`), class seçicisi, Grid (`grid-template-columns`, `fr`), tablo stili (`border-collapse`), medya sorguları, JavaScript nesne ve dizi, tarayıcı konsolu.

### Hafta 5 
- Yapılanlar: Giriş formu JavaScript ile doğrulanıyor (boş alan, hatalı kullanıcı adı veya şifre). Oturum açma ve kapatma eklendi; giriş yapmadan akış, profil ve geçmiş sayfalarına girilemiyor. Veri katmanı (`storage.js`) localStorage üzerinde kuruldu: örnek kullanıcılar ilk açılışta localStorage'a kopyalanıyor, giriş yapan kullanıcı burada tutuluyor.
- Öğrenilenler: değişken, fonksiyon, if, `find`, DOM (`getElementById`, `textContent`), olaylar (`addEventListener`, `preventDefault`), localStorage, JSON, `async`/`await`.

### Hafta 6 
- Not: Bu haftanın son günü, bölümden bir hocamızın danışmanlığında hazırladığımız makalenin bir yarışmaya son başvuru tarihine denk geldi. O hafta işleri yetiştiremediğim için 6. haftanın işleri sonraki günlerde yapıldı ve 19 Aralık'ta GitHub'a gönderildi; videosu da geç yüklendi.
- Yapılanlar: Akış sayfasındaki kombin kartları artık elle yazılmıyor; bugünün kombinleri localStorage'daki verilerden JavaScript ile oluşturuluyor (feed.js). Örnek veriye (seed.js) kullanıcıların kombinleri, yorumları ve oyları eklendi; site ilk açıldığında bunlar da localStorage'a kopyalanıyor ve "kaç gün önce" bilgisi gerçek tarihe çevriliyor. Yorumlar: yorum ekleme (boş yorum JavaScript ile engelleniyor), listeleme, kendi yorumunu silme ve "Yanıtla" ile @kullanıcı yanıtlama.

### Hafta 7
- Not: 6. haftadaki gecikme nedeniyle bu haftanın işleri de geç yapıldı
- Yapılanlar: Akıştaki "Bugünün kombinini paylaş" formu çalışır hale geldi: fotoğraf seçilince türü (sadece resim) ve boyutu (en fazla 500 KB) JavaScript ile kontrol ediliyor, uygunsa fotoğraf önizleniyor; Paylaş'a basınca fotoğraf metne (base64) çevrilip localStorage'a kaydediliyor ve kombin akışa ekleniyor. Kullanıcı kendi kombininin açıklamasını düzenleyebiliyor ve kombinini silebiliyor (silinen kombinin yorumları ve oyları da siliniyor). Paylaşma formunun görünümü yenilendi. Kombin kartlarındaki kullanıcı adları o kişinin profil adresine bağlandı.

### Hafta 8
- Yapılanlar: Oylama: akıştaki "Günün en iyisi seç" butonu çalışır hale geldi. Her kullanıcı günde bir oy verebiliyor; başka bir kombine oy verince oyu oraya taşınıyor, "✓ Oyun burada" butonuna basınca oyu geri alınıyor. Kullanıcı kendi kombinine oy veremiyor (kendi kartında oy butonu çıkmıyor). Günün sıralaması oylardan hesaplanıyor (beraberlikte aynı sıra) ve akıştaki "Bugünün sıralaması" tablosu artık bu hesaptan oluşturuluyor: tabloda oy almış kombinler görünüyor ve oy verilince tablo anında güncelleniyor. Örnek verideki bazı açıklama ve yorumlar güncellendi.
- Plandan sapma: profil sayfasının verilerden oluşturulması 9. haftaya ertelendi.

### Hafta 9
- Yapılanlar: Profil sayfası verilerden oluşturuluyor (`profile.js`): profil bilgileri, toplam paylaşım sayısı, kazanma sayısı ve bugünkü kombinler; akıştaki bir isme tıklayınca o kişinin profili açılıyor. Geçmiş sayfası verilerden oluşturuluyor (`history.js`): seçilen kullanıcının eski kombinleri tarihe göre gruplanıyor, o günün birincisi olan kombinde "Günün kazananı" rozeti çıkıyor. Akıştaki kombinler saate göre sıralanıyor. 1. gösterimdeki geri bildirim üzerine sayfaların görünümü geliştirildi: logo, kareli arka plan, başlık kutuları, kombin kartlarında bantlar, daha büyük fotoğraflar, yeni tablo stili (1. sıra sarı) ve geniş ekranda kenar süsleri. Genel test ve telefon görünümü kontrolü yapıldı, README güncellendi.
- Öğrenilenler: `URLSearchParams`, `includes`, `for...of`, tarihi yazıya çevirme (`toLocaleDateString`), `sort`; CSS'te `:not()`, `nth-child`, `:focus`, `border-spacing`, birden fazla arka plan resmi.
