// FitCheck - geçmiş sayfası (history.html)
// 🎥9️⃣ Plan 9. hafta "geçmiş sayfasının verilerden oluşturulması":
// seçilen kişinin eski kombinleri (bugün hariç) elle yazılmıyor, localStorage'daki veriden (storage.js) geliyor.
// Sayfa ilk açılınca: adreste ?user=gece varsa gece'nin (profildeki linkten gelince), yoksa giriş yapan kişinin geçmişi.
// Geçmişte oy, yorum yazma, Düzenle / Sil yok; sadece gösterim.
//
// PLAN → NEREDE (Cmd + F ile başlığı arat)
//   9. hafta  Geçmiş sayfasının verilerden oluşturulması .. showHistory
//             Tarihe göre gruplama ........................ "--- Geçmiş günler" + "--- Her gün için bir bölüm"
//             "Günün kazananı" rozeti ..................... "--- Kazanan rozeti" (sıralama: storage.js getRanking)
//             Kullanıcı seçimi (Göster butonu) ............ "--- Kullanıcı seçimi"
//             İlk açılışta kimin geçmişi .................. "--- İlk açılış"

const historyForm = document.getElementById("history-form");   // kullanıcı seçme formu
const historyUser = document.getElementById("history-user");   // açılır seçim kutusu
const historyDays = document.getElementById("history-days");   // günlerin konacağı boş yer

// Kullanıcının yazdığı metni (açıklama, yorum) güvenli hale getirir (feed.js'teki ile aynı):
// < > gibi işaretler HTML etiketi sanılmasın, düz yazı olarak görünsün.
function escapeHTML(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// "2026-12-26" yazısını "26 Aralık 2026" yapar (gün başlığı için)
function formatDate(date) {
  const d = new Date(date + "T00:00");
  return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}

// Adı verilen kişinin geçmiş kombinlerini gün gün sayfaya yazar
async function showHistory(username) {
  const fits = await getFits();
  const comments = await getComments();

  // --- Geçmiş günler ---
  // Kişinin bugünden önce kombin paylaştığı günler (her gün listede bir kere), en yeni gün başta.
  const days = [];
  fits.forEach(function (fit) {
    if (fit.user === username && fit.date !== getToday() && !days.includes(fit.date)) {
      days.push(fit.date);
    }
  });
  days.sort();      // eskiden yeniye
  days.reverse();   // ters çevir: yeniden eskiye

  historyDays.innerHTML = "";   // önceki kişinin günlerini sil
  if (days.length === 0) {
    historyDays.innerHTML = "<p>Geçmiş kombini yok.</p>";
    return;
  }

  // --- Her gün için bir bölüm ---
  // O günün sıralamasından bu kişinin kombinleri alınır (satırda kombin, oy sayısı ve sıra hazır geliyor).
  for (const day of days) {
    const ranking = await getRanking(day);
    const rows = ranking.filter(row => row.fit.user === username);

    const section = document.createElement("section");
    section.innerHTML = `<h3>${formatDate(day)}</h3>`;

    rows.forEach(function (row) {
      const fit = row.fit;
      const fitComments = comments.filter(c => c.fitId === fit.id);

      // --- Kazanan rozeti ---
      // O günün 1. sırasındaysa ve en az 1 oy aldıysa (profildeki kazanma sayısı ile aynı kural)
      let badgeHTML = "";
      if (row.rank === 1 && row.voteCount > 0) {
        badgeHTML = "<p><strong>🏆 Günün kazananı</strong></p>";
      }

      // Yorum listesi (yoksa "Henüz yorum yok."); butonsuz
      let commentsHTML = "";
      if (fitComments.length === 0) {
        commentsHTML = "<p>Henüz yorum yok.</p>";
      } else {
        commentsHTML = "<ul>";
        fitComments.forEach(function (comment) {
          commentsHTML += `<li><b>${comment.user}:</b> ${escapeHTML(comment.text)}</li>`;
        });
        commentsHTML += "</ul>";
      }

      const article = document.createElement("article");
      article.innerHTML = `
        <img src="${fit.photo}" alt="${fit.user} kombini" width="250">
        <p>${escapeHTML(fit.caption)}</p>
        <p><small>${fit.time} · ${row.voteCount} oy</small></p>
        ${badgeHTML}

        <section>
          <h4>Yorumlar</h4>
          ${commentsHTML}
        </section>
      `;
      section.appendChild(article);
    });

    historyDays.appendChild(section);
  }
}

// --- Kullanıcı seçimi ---
// Göster'e basınca: sayfa yenilenmeden seçilen kişinin geçmişi yazılır.
historyForm.addEventListener("submit", function (e) {
  e.preventDefault();
  showHistory(historyUser.value);
});

// --- İlk açılış ---
// Adreste ?user= varsa ve öyle biri varsa o kişi, yoksa giriş yapan kişi seçilir ve geçmişi gösterilir.
async function openHistory() {
  const params = new URLSearchParams(window.location.search);
  const user = await getUser(params.get("user"));
  if (user) {
    historyUser.value = user.username;
  } else {
    historyUser.value = await getSession();
  }
  showHistory(historyUser.value);
}

openHistory();


// ----------------------------------------------------------------------
// BİZİM YAZDIĞIMIZ FONKSİYONLAR
//   escapeHTML(metin)     kullanıcı yazısındaki < > işaretlerini zararsız yapar (feed.js'teki ile aynı)
//   formatDate(tarih)     🎥9️⃣ "2026-12-26" → "26 Aralık 2026"
//   showHistory(ad)       🎥9️⃣ o kişinin geçmiş kombinlerini gün gün yazar (rozet ve yorumlarla)
//   openHistory()         🎥9️⃣ sayfa ilk açılınca kimin geçmişi gösterilecek, onu bulur
//   (isimsiz) submit      🎥9️⃣ Göster: seçilen kişinin geçmişini gösterir
//
// STORAGE.JS'TEN KULLANILANLAR
//   getFits, getComments, getUser, getSession, getToday, getRanking
//
// KULLANILAN HAZIR FONKSİYONLAR
//   🎥9️⃣ tarih.toLocaleDateString("tr-TR", {...})   tarihi Türkçe yazıya çevirir
//   🎥9️⃣ liste.reverse()                 listeyi ters çevirir
//   liste.sort()                         yazıları küçükten büyüğe sıralar ("2026-12-25", "2026-12-26")
//   new URLSearchParams(...), params.get("user")   adresteki ?user= bilgisini okur
//   liste.includes(x)                    x listede var mı
//   for (const day of days)              listenin her elemanı için döner; içinde await kullanılabilir
//   document.getElementById / createElement, appendChild   etiketi bul / üret / sayfaya tak
//   addEventListener("submit"), e.preventDefault()          Göster'i dinle / sayfa yenilenmesin
//   liste.filter / forEach / push, metin.replaceAll         kombinleri, yorumları, metni işler
//   .value, .innerHTML, .length (fonksiyon değil, özellik)
//        kutuda seçili değer, içine HTML yaz, kaç eleman var
// ----------------------------------------------------------------------
