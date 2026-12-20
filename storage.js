// FitCheck - veri katmanı
// Veriyle ilgili bütün işler bu dosyada; sayfa kodları localStorage'a doğrudan dokunmaz.
// Fonksiyonlar async: ileride veritabanına geçilirse sadece bu dosya değişir.
//
// PLANA GORE İŞLER
//   5. hafta  Veri katmanı (localStorage) ..................... bu dosyanın tamamı
//   6. hafta  Akışın verisi (kombin, yorum, oy) ............... "--- Tarih ---" + ilk açılış kopyaları, getFits / getVotes
//   6. hafta  Yorumlar: ekleme, listeleme, silme .............. "--- Yorumlar ---"
//   7. hafta  Fotoğraf yükleyerek kombin ekleme ............... "--- Kombinler ---" → addFit
//   7. hafta  Kendi kombininin açıklamasını düzenleme, silme .. "--- Kombinler ---" → updateFit, deleteFit
//   8. hafta  Oylama (günde bir oy) ........................... "--- Oylar ---" → addVote, removeVote
//   8. hafta  Günün sıralaması (beraberlikler dahil) .......... "--- Günün sıralaması ---" → getRanking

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
// 🎥7️⃣ Plan 7. hafta: kombin ekleme (addFit), açıklamayı düzenleme (updateFit), silme (deleteFit).

// Bütün kombinleri döndürür
async function getFits() {
  return JSON.parse(localStorage.getItem("fits"));
}

// 🎥7️⃣ Yeni kombini listenin sonuna ekler (feed.js'teki Paylaş formu çağırır).
// id = "fit" + şu anki zaman (tekrar etmez); tarih = bugün; saat = şu an ("14:05").
// photo: fotoğrafın yazıya (base64) çevrilmiş hali; img src'ye doğrudan konabiliyor.
async function addFit(user, photo, caption) {
  const fits = await getFits();
  const now = new Date();
  const time = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
  fits.push({ id: "fit" + Date.now(), user: user, date: getToday(), time: time, photo: photo, caption: caption });
  localStorage.setItem("fits", JSON.stringify(fits));
}

// 🎥7️⃣ id'si verilen kombinin açıklamasını değiştirir (feed.js'teki Düzenle butonu çağırır).
// find, listedeki kombinin kendisini verir; onun caption'ını değiştirince listedeki de değişir.
async function updateFit(fitId, newCaption) {
  const fits = await getFits();
  const fit = fits.find(f => f.id === fitId);
  fit.caption = newCaption;
  localStorage.setItem("fits", JSON.stringify(fits));
}

// 🎥7️⃣ id'si verilen kombini siler; o kombine ait yorumları ve oyları da siler (sahipsiz kayıt kalmasın).
// Üçünde de aynı yöntem: filter ile "bu kombine ait olmayanları" tut, listeyi geri yaz.
async function deleteFit(fitId) {
  const fits = await getFits();
  localStorage.setItem("fits", JSON.stringify(fits.filter(f => f.id !== fitId)));

  const comments = await getComments();
  localStorage.setItem("comments", JSON.stringify(comments.filter(c => c.fitId !== fitId)));

  const votes = await getVotes();
  localStorage.setItem("votes", JSON.stringify(votes.filter(v => v.fitId !== fitId)));
}

// --- Oylar ---
// 🎥6️⃣ Karttaki "N oy" = o kombine ait oy kayıtlarının sayısı (getVotes).
// 🎥8️⃣ Plan 8. hafta "oylama (günde bir oy)": oy verme (addVote), oyu geri alma (removeVote).

// Bütün oyları döndürür
async function getVotes() {
  return JSON.parse(localStorage.getItem("votes"));
}

// 🎥8️⃣ Oy verir (feed.js'teki "Günün en iyisi seç" butonu çağırır).
// Önce bu kişinin bugünkü oyu (varsa) silinir, sonra bu kombine yeni oy eklenir.
// Böylece herkesin bir günde en fazla 1 oyu olur; başka karta basınca oy oraya taşınır.
async function addVote(voter, fitId) {
  const votes = await getVotes();
  const today = getToday();
  const remaining = votes.filter(v => !(v.voter === voter && v.date === today));
  remaining.push({ voter: voter, fitId: fitId, date: today });
  localStorage.setItem("votes", JSON.stringify(remaining));
}

// 🎥8️⃣ Oyu geri alır (feed.js'teki "✓ Oyun burada" butonu çağırır): kişinin bugünkü oyu silinir.
// addVote'un ilk yarısıyla aynı; sadece yeni oy eklenmiyor.
async function removeVote(voter) {
  const votes = await getVotes();
  const today = getToday();
  const remaining = votes.filter(v => !(v.voter === voter && v.date === today));
  localStorage.setItem("votes", JSON.stringify(remaining));
}

// --- Günün sıralaması ---
// 🎥8️⃣ Plan 8. hafta "günün sıralaması (beraberlikler dahil)".
// Verilen günün kombinlerini oy sayısına göre çoktan aza sıralar ve sıra numarası verir.
// Beraberlikte aynı sıra: oylar 3, 3, 1 ise sıralar 1, 1, 2.
// Kazanan hiçbir yere kaydedilmez, her seferinde buradan hesaplanır.
// Kullananlar: akıştaki sıralama tablosu (feed.js), profildeki kazanma sayısı (profile.js, 8. hafta).
async function getRanking(date) {
  const fits = await getFits();
  const votes = await getVotes();
  const dayFits = fits.filter(f => f.date === date);   // sadece o günün kombinleri

  // Her kombin için bir satır: kombin + oy sayısı (sıra numarası aşağıda konacak)
  const ranking = [];
  dayFits.forEach(function (fit) {
    const voteCount = votes.filter(v => v.fitId === fit.id).length;
    ranking.push({ fit: fit, voteCount: voteCount, rank: 0 });
  });

  // Çok oydan aza sırala
  ranking.sort((a, b) => b.voteCount - a.voteCount);

  // Sıra numarası: oy sayısı bir öncekinden farklıysa sıra 1 artar, aynıysa aynı kalır
  let rank = 0;
  let previousCount = -1;
  ranking.forEach(function (row) {
    if (row.voteCount !== previousCount) {
      rank = rank + 1;
      previousCount = row.voteCount;
    }
    row.rank = rank;
  });

  return ranking;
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
//   addFit(user, photo, caption)    🎥7️⃣ yeni kombini (bugün, şu anki saatle) listenin sonuna ekler
//   updateFit(fitId, caption)       🎥7️⃣ o kombinin açıklamasını değiştirir
//   deleteFit(fitId)                🎥7️⃣ kombini, yorumlarını ve oylarını siler
//   getVotes()            bütün oyları verir
//   addVote(voter, fitId)           🎥8️⃣ kişinin bugünkü eski oyunu silip bu kombine yeni oy ekler
//   removeVote(voter)               🎥8️⃣ kişinin bugünkü oyunu siler (oyu geri alma)
//   getRanking(tarih)               🎥8️⃣ o günün kombinlerini oya göre sıralar, sıra numarası verir (beraberlikte aynı)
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
//   Date.now()             şu anın milisaniye sayısı (yorum ve kombin id'si için)
//   getHours / getMinutes  🎥7️⃣ şu anki saat ve dakika (yeni kombinin saati)
//   liste.sort((a, b) => b.x - a.x)   🎥8️⃣ listeyi yerinde sıralar; b - a → büyükten küçüğe
// ----------------------------------------------------------------------