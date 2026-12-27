// FitCheck - profil sayfası (profile.html)
// 🎥9️⃣ Plan 8. hafta "profil sayfasının verilerden oluşturulması (kazanma ve paylaşım sayısı dahil)" (9. haftada yapıldı):
// profil bilgileri, istatistikler ve bugünkü kombinler elle yazılmıyor, localStorage'daki veriden (storage.js) geliyor.
// Adreste ?user=gece varsa gece'nin profili (akışta isme tıklayınca), yoksa giriş yapan kişinin profili (menüde "Profilim").
// Profilde Düzenle / Sil, oy ve yorum yazma yok; sadece gösterim.
//
// PLAN → NEREDE (Cmd + F ile başlığı arat)
//   8. hafta  Profil sayfasının verilerden oluşturulması .. showProfile   (planda 8. hafta, 9. haftada yapıldı)
//             Kimin profili (?user=) ...................... "--- Kimin profili"
//             Profil bilgileri (foto, ad, bio) ............ "--- Profil bilgileri"
//             Paylaşım sayısı ve kazanma sayısı ........... "--- İstatistikler" (kazanma: storage.js getRanking)
//             Bugünkü kombinleri ve yorumları ............. "--- Bugünkü kombinleri"

// Kullanıcının yazdığı metni (açıklama, yorum) güvenli hale getirir (feed.js'teki ile aynı):
// < > gibi işaretler HTML etiketi sanılmasın, düz yazı olarak görünsün.
function escapeHTML(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Profil sayfasını veriden doldurur
async function showProfile() {
  const users = await getUsers();
  const fits = await getFits();
  const votes = await getVotes();
  const comments = await getComments();
  const currentUser = await getSession();

  // --- Kimin profili ---
  // Adresteki ?user= bilgisini oku. O isimde biri yoksa (ya da adreste yoksa) giriş yapan kişinin profili.
  const params = new URLSearchParams(window.location.search);
  const username = params.get("user");
  let user = users.find(u => u.username === username);
  if (!user) {
    user = users.find(u => u.username === currentUser);
  }

  // --- Profil bilgileri ---
  const avatar = document.getElementById("profile-avatar");
  avatar.src = user.avatar;
  avatar.alt = user.username + " profil fotoğrafı";
  document.getElementById("profile-name").textContent = user.username;
  document.getElementById("profile-bio").textContent = user.bio;
  // "Geçmiş kombinlerini gör" linki bu kişinin geçmişine gitsin (history.js adresteki ?user='ı okuyor)
  document.getElementById("history-link").href = "history.html?user=" + user.username;

  // --- İstatistikler ---
  // Toplam paylaşım: bu kişinin bütün kombinleri (bugün + geçmiş)
  const userFits = fits.filter(f => f.user === user.username);
  document.getElementById("fit-count").textContent = userFits.length;

  // Kazanma sayısı: sadece kapanmış günler (bugün hariç, bugünün sıralaması daha bitmedi).
  // Kişinin kombin paylaştığı her geçmiş gün için getRanking'e bakılır: o günün 1. sırasında
  // (en az 1 oyla) onun kombini varsa o gün kazanmış sayılır. Beraberlikte 1. olanların hepsi kazanır.
  const pastDays = [];
  userFits.forEach(function (fit) {
    if (fit.date !== getToday() && !pastDays.includes(fit.date)) {
      pastDays.push(fit.date);
    }
  });

  let winCount = 0;
  for (const day of pastDays) {
    const ranking = await getRanking(day);
    const winner = ranking.find(row => row.rank === 1 && row.voteCount > 0 && row.fit.user === user.username);
    if (winner) {
      winCount = winCount + 1;
    }
  }
  document.getElementById("win-count").textContent = winCount;

  // --- Bugünkü kombinleri ---
  // Bu kişinin bugünkü kombinleri: foto, açıklama, saat · oy sayısı, yorumlar (sadece okunur).
  const profileFits = document.getElementById("profile-fits");
  const todayFits = userFits.filter(f => f.date === getToday());

  if (todayFits.length === 0) {
    profileFits.innerHTML = "<p>Bugün henüz kombin paylaşılmadı.</p>";
    return;
  }

  todayFits.forEach(function (fit) {
    const voteCount = votes.filter(v => v.fitId === fit.id).length;
    const fitComments = comments.filter(c => c.fitId === fit.id);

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
      <p><small>${fit.time} · ${voteCount} oy</small></p>

      <section>
        <h3>Yorumlar</h3>
        ${commentsHTML}
      </section>
    `;
    profileFits.appendChild(article);
  });
}

showProfile();


// ----------------------------------------------------------------------
// BİZİM YAZDIĞIMIZ FONKSİYONLAR
//   escapeHTML(metin)     kullanıcı yazısındaki < > işaretlerini zararsız yapar (feed.js'teki ile aynı)
//   showProfile()         🎥9️⃣ kimin profili olduğunu bulur; bilgileri, istatistikleri ve bugünkü kombinleri yazar
//
// STORAGE.JS'TEN KULLANILANLAR
//   getUsers, getFits, getVotes, getComments, getSession, getToday, getRanking
//
// KULLANILAN HAZIR FONKSİYONLAR
//   🎥9️⃣ new URLSearchParams(window.location.search)   adresin ? sonrasını ("?user=gece") okunur hale getirir
//   🎥9️⃣ params.get("user")              adresteki user bilgisinin değeri ("gece"; yoksa null)
//   🎥9️⃣ liste.includes(x)               x listede var mı (true / false)
//   🎥9️⃣ for (const day of pastDays)     listenin her elemanı için döner; içinde await kullanılabilir
//   document.getElementById(...)         id'si verilen etiketi bulur
//   document.createElement("article")    yeni boş etiket üretir
//   eleman.appendChild(x)                x'i sayfaya, elemanın içine takar
//   liste.filter / find / forEach / push kombinleri, kullanıcıyı, yorumları işler
//   metin.replaceAll(a, b)               escapeHTML'de işaretleri değiştirir
//   .src, .alt, .href, .textContent, .innerHTML, .length (fonksiyon değil, özellik)
//        resmin yolu / alt yazısı, linkin adresi, içine yazı / HTML yaz, kaç eleman var
// ----------------------------------------------------------------------
