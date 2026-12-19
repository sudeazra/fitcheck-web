// FitCheck - akış sayfası (feed.html)
// 🎥6️⃣ Plan 6. hafta "akışın verilerden oluşturulması": bugünün kombin kartları elle yazılmıyor,
// localStorage'daki veriden (storage.js) JS ile üretiliyor.

// Kartların konacağı yer: feed.html'deki <div id="fit-list">
const fitList = document.getElementById("fit-list");

// Kullanıcının yazdığı metni (açıklama, yorum) güvenli hale getirir:
// < > gibi işaretler HTML etiketi sanılmasın, düz yazı olarak görünsün.
function escapeHTML(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Bugünün kombinlerini kart olarak çizer
async function showFeed() {
  // 1) Veriyi al (storage.js)
  const fits = await getFits();
  const users = await getUsers();
  const votes = await getVotes();
  const comments = await getComments();

  // 2) Sadece tarihi bugün olan kombinler
  const todayFits = fits.filter(fit => fit.date === getToday());

  // 3) Önce listeyi boşalt (sayfa yeniden çizilince kartlar iki kere görünmesin)
  fitList.innerHTML = "";

  if (todayFits.length === 0) {
    fitList.innerHTML = "<p>Bugün henüz kombin paylaşılmadı.</p>";
    return;
  }

  // 4) Her kombin için bir kart
  todayFits.forEach(function (fit) {
    const user = users.find(u => u.username === fit.user);              // avatar için
    const voteCount = votes.filter(v => v.fitId === fit.id).length;     // karttaki "N oy"
    const fitComments = comments.filter(c => c.fitId === fit.id);       // bu kombinin yorumları

    // Yorum listesi (yoksa "Henüz yorum yok.")
    let commentsHTML = "";
    if (fitComments.length === 0) {
      commentsHTML = "<p>Henüz yorum yok.</p>";
    } else {
      commentsHTML = "<ul>";
      fitComments.forEach(function (comment) {
        commentsHTML += `
          <li>
            <b>${comment.user}:</b> ${escapeHTML(comment.text)}
            <button type="button">Yanıtla</button>
          </li>`;
      });
      commentsHTML += "</ul>";
    }

    // Kart: feed.html'deki elle yazılmış kartın aynısı, değişen yerlere veri konuyor
    const article = document.createElement("article");
    article.innerHTML = `
      <header>
        <img src="${user.avatar}" alt="${fit.user} profil fotoğrafı" width="40" height="40">
        <div>
          <a href="profile.html">${fit.user}</a>
          <small>bugün ${fit.time}</small>
        </div>
      </header>

      <img src="${fit.photo}" alt="${fit.user} kombini" width="300">

      <p>${escapeHTML(fit.caption)}</p>

      <p>
        <button type="button">Günün en iyisi seç</button>
        <span>${voteCount} oy</span>
      </p>

      <section>
        <h3>Yorumlar</h3>
        ${commentsHTML}
        <form>
          <label for="comment-${fit.id}">Yorum yaz</label>
          <input type="text" id="comment-${fit.id}" name="comment" placeholder="Yorumun...">
          <button type="submit">Gönder</button>
        </form>
      </section>
    `;

    fitList.appendChild(article);   // kartı sayfaya ekle
  });
}

showFeed();
