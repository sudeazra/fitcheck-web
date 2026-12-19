// FitCheck - veri katmanı
// Veriyle ilgili bütün işler bu dosyada; sayfa kodları localStorage'a doğrudan dokunmaz.
// Fonksiyonlar async: ileride veritabanına geçilirse sadece bu dosya değişir.

// İlk açılış: localStorage'da kullanıcılar yoksa örnek veriyi (SEED) kopyala
if (localStorage.getItem("users") === null) {
  localStorage.setItem("users", JSON.stringify(SEED.users));   //  JSON.stringify(...)  → dizi kaybolmasın diye saklamak için metne cevirir (localStorage sadece metin saklıyor).

}

// --- Tarih ---
// 🎥6️⃣ Seed'de tarih yerine daysAgo var (0 = bugün, 1 = dün). Bu fonksiyon onu gerçek tarihe çevirir.
// Sonuç "2026-12-13" biçiminde, bilgisayarın yerel saatine göre (gün gece 00:00'da değişir).
// Akış "tarihi bugün olan kombinler"i göstermek için getToday'i kullanır (feed.js).
function daysAgoToDate(daysAgo) {
  const d = new Date();                      // şu an
  d.setDate(d.getDate() - daysAgo);          // daysAgo gün geri git
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");   // ay 0'dan başlar → +1; tek haneyse başına 0
  const day = String(d.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

// Bugünün tarihi ("2026-12-13")
function getToday() {
  return daysAgoToDate(0);
}

// 🎥6️⃣ İlk açılış: kombinler, yorumlar, oylar da yoksa SEED'den kopyala (her biri ayrı kontrol edilir).
// Kombin ve oylarda daysAgo yerine gerçek tarih (date) yazılır; localStorage'da hep tarih durur.
if (localStorage.getItem("fits") === null) {
  const fits = [];
  SEED.fits.forEach(function (fit) {
    fits.push({ id: fit.id, user: fit.user, date: daysAgoToDate(fit.daysAgo), time: fit.time, photo: fit.photo, caption: fit.caption });
  });
  localStorage.setItem("fits", JSON.stringify(fits));
}

if (localStorage.getItem("comments") === null) {
  localStorage.setItem("comments", JSON.stringify(SEED.comments));   // yorumlarda tarih yok, olduğu gibi kopyalanır
}

if (localStorage.getItem("votes") === null) {
  const votes = [];
  SEED.votes.forEach(function (vote) {
    votes.push({ voter: vote.voter, fitId: vote.fitId, date: daysAgoToDate(vote.daysAgo) });
  });
  localStorage.setItem("votes", JSON.stringify(votes));
}

// --- Kullanıcılar ---

// Bütün kullanıcıları döndürür
async function getUsers() {
  return JSON.parse(localStorage.getItem("users")); // duz yazı seklindeylen dogru okunamaz
}

// Kullanıcı adına göre tek kullanıcıyı döndürür (yoksa undefined). giriş kontrolu bunu kulanır
async function getUser(username) {
  const users = await getUsers();
  return users.find(u => u.username === username);
}

// --- Oturum (şu an giriş yapmış kişi) ---

async function setSession(username) {
  localStorage.setItem("currentUser", username);
}

async function getSession() {
  return localStorage.getItem("currentUser");
}

async function clearSession() {
  localStorage.removeItem("currentUser");
}

// --- Kombinler ---
// 🎥6️⃣ Plan 6. hafta "akışın verilerden oluşturulması": feed.js kartları bu listeden çizer.
// (Ekleme, düzenleme, silme fonksiyonları 7. haftada buraya eklenecek.)

// Bütün kombinleri döndürür
async function getFits() {
  return JSON.parse(localStorage.getItem("fits"));
}

// --- Oylar ---
// 🎥6️⃣ Şimdilik sadece okuma: karttaki "N oy" = o kombine ait oy kayıtlarının sayısı. Oy verme 8. haftada.

// Bütün oyları döndürür
async function getVotes() {
  return JSON.parse(localStorage.getItem("votes"));
}

// --- Yorumlar ---
// 🎥6️⃣ Plan 6. hafta "yorumlar: ekleme, listeleme, kendi yorumunu silme".

// Bütün yorumları döndürür (listeleme)
async function getComments() {
  return JSON.parse(localStorage.getItem("comments"));
}

// Yeni yorum ekler. id burada üretilir: "c" + şu anki zaman (milisaniye), hiç tekrar etmez.
async function addComment(fitId, user, text) {
  const comments = await getComments();
  comments.push({ id: "c" + Date.now(), fitId: fitId, user: user, text: text });
  localStorage.setItem("comments", JSON.stringify(comments));
}

// id'si verilen yorumu siler (o yorum hariç diğerlerini tutar)
async function deleteComment(commentId) {
  const comments = await getComments();
  const remaining = comments.filter(c => c.id !== commentId);
  localStorage.setItem("comments", JSON.stringify(remaining));
}


// ----------------------------------------------------------------------
// BİZİM YAZDIĞIMIZ FONKSİYONLAR
//   daysAgoToDate(n)      "n gün önce"yi "2026-12-17" gibi tarih metnine çevirir
//   getToday()            bugünün tarihi
//   getUsers()            bütün kullanıcıları verir
//   getUser(ad)           adı verilen tek kullanıcıyı bulur (yoksa undefined)
//   setSession(ad)        giriş yapan kişiyi kaydeder (currentUser)
//   getSession()          şu an kim giriş yapmış (yoksa null)
//   clearSession()        çıkış: currentUser'ı siler
//   getFits()             bütün kombinleri verir
//   getVotes()            bütün oyları verir
//   getComments()         bütün yorumları verir
//   addComment(fitId, user, text)   yeni yorumu id vererek listenin sonuna ekler
//   deleteComment(id)     o id'li yorumu siler
//
// KULLANILAN HAZIR FONKSİYONLAR
//   localStorage.getItem / setItem / removeItem   tarayıcı deposundan oku / yaz / sil
//   JSON.stringify / JSON.parse                   diziyi metne çevir / metni diziye çevir
//   liste.find(...)        koşula uyan ilk elemanı bulur
//   liste.filter(...)      koşula uyanların hepsinden yeni liste yapar
//   liste.forEach(...)     her eleman için bir iş yapar
//   liste.push(x)          listenin sonuna ekler
//   new Date()             şu anki tarih ve saat
//   getDate / setDate / getMonth / getFullYear    tarihten gün / ay / yıl okur, günü ayarlar
//   String(sayı)           sayıyı metne çevirir
//   metin.padStart(2, "0") "5" yi "05" yapar
//   Date.now()             şu anın milisaniye sayısı (yorum id'si için)
// ----------------------------------------------------------------------