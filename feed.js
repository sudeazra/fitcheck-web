// FitCheck - akış sayfası (feed.html)
// 🎥6️⃣ Plan 6. hafta "akışın verilerden oluşturulması": bugünün kombin kartları elle yazılmıyor,
// localStorage'daki veriden (storage.js) JS ile üretiliyor.
// 🎥6️⃣ Plan 6. hafta "yorumlar": ekleme (boş yorum kontrolü), listeleme, kendi yorumunu silme, @kullanıcı ile yanıtlama.
//
// PLAN → NEREDE (Cmd + F ile başlığı arat)
//   6. hafta  Akışın verilerden oluşturulması ...... showFeed (1–4 numaralı adımlar)
//   6. hafta  Yorumlar: ekle, listele, sil, yanıtla . "--- Yorum işlevleri"
//   7. hafta  Fotoğraf yükleyerek kombin ekleme
//             (tür ve boyut doğrulamalı) ............ "--- Kombin paylaşma"
//   7. hafta  Kendi kombininin açıklamasını
//             düzenleme ve silme .................... "--- Kendi kombinini düzenleme / silme"
//   8. hafta  Oylama (günde bir oy, kendi
//             kombinine oy verilemez) ............... "Oy kısmı" (voteHTML) + "--- Oy verme / geri alma"
//   8. hafta  Günün sıralaması, sıralama tablosunun
//             verilerden oluşturulması .............. "--- Bugünün sıralaması tablosu" (showRanking)
//                                                      (sıralama hesabı: storage.js getRanking)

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

// --- Bugünün sıralaması tablosu ---
// 🎥8️⃣ Plan 8. hafta "sıralama tablosunun verilerden oluşturulması".
// getRanking'den bugünün sıralamasını alır, sadece oy almış kombinleri tabloya satır olarak yazar.
// 1. sıradaki satır(lar)a class="birinci" verilir (🎥9️⃣ style.css .birinci ile sarı).
// showFeed her çalıştığında bunu da çağırır: oy verince tablo da anında değişir.
const rankingBody = document.getElementById("ranking-body");

async function showRanking() {
  const ranking = await getRanking(getToday());
  const voted = ranking.filter(row => row.voteCount > 0);   // 0 oyluları tabloya koyma

  rankingBody.innerHTML = "";   // eski satırları sil
  if (voted.length === 0) {
    rankingBody.innerHTML = `<tr><td colspan="4">Bugün henüz oy verilmedi.</td></tr>`;
    return;
  }

  voted.forEach(function (row) {
    const tr = document.createElement("tr");
    if (row.rank === 1) {
      tr.className = "birinci";
    }
    tr.innerHTML = `
      <td>${row.rank}</td>
      <td><img src="${row.fit.photo}" alt="${row.fit.user} kombini" width="50"></td>
      <td>${row.fit.user}</td>
      <td>${row.voteCount}</td>
    `;
    rankingBody.appendChild(tr);
  });
}

// Bugünün kombinlerini kart olarak çizer (yorum eklenince/silinince tekrar çağrılır)
async function showFeed() {
  showRanking();   // 🎥8️⃣ sıralama tablosunu da yeniden çiz

  // 1) Veriyi al (storage.js)
  const fits = await getFits();
  const users = await getUsers();
  const votes = await getVotes();
  const comments = await getComments();
  const currentUser = await getSession();   // giriş yapmış kişi: yorumu kim yazıyor, Sil kimde görünecek

  // 2) Sadece tarihi bugün olan kombinler
  const todayFits = fits.filter(fit => fit.date === getToday());

  // 🎥9️⃣ Kartları saate göre eskiden yeniye sırala (09:41 en üstte, en son paylaşılan en altta)
  todayFits.sort((a, b) => a.time.localeCompare(b.time));

  // 🎥8️⃣ Benim bugünkü oyum (bugün oy vermediysem undefined): hangi kartta "Oyun burada" yazacağını bulmak için
  const myVote = votes.find(v => v.voter === currentUser && v.date === getToday());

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

    // Yorum listesi (yoksa "Henüz yorum yok."). Sil butonu sadece kendi yorumunda.
    let commentsHTML = "";
    if (fitComments.length === 0) {
      commentsHTML = "<p>Henüz yorum yok.</p>";
    } else {
      commentsHTML = "<ul>";
      fitComments.forEach(function (comment) {
        let deleteButton = "";
        if (comment.user === currentUser) {
          deleteButton = `<button type="button" class="delete-button" data-id="${comment.id}">Sil</button>`;
        }
        commentsHTML += `
          <li>
            <b>${comment.user}:</b> ${escapeHTML(comment.text)}
            <button type="button" class="reply-button" data-user="${comment.user}">Yanıtla</button>
            ${deleteButton}
          </li>`;
      });
      commentsHTML += "</ul>";
    }

    // 🎥7️⃣ Düzenle / Sil butonları sadece kendi kombinimde çizilir (giriş yapan kişi = kombinin sahibi)
    let ownerButtons = "";
    if (fit.user === currentUser) { //sadeece fit sahibne bunlar goruncek
      ownerButtons = `
        <p>
          <button type="button" class="edit-fit">Düzenle</button>
          <button type="button" class="delete-fit">Sil</button>
        </p>`;
    }
    
    // 🎥8️⃣ Oy kısmı: kendi kombinimde buton yok (kendine oy verilemez).
    // Bugün bu kombine oy verdiysem "✓ Oyun burada" (basınca oy geri alınır); değilse "Günün en iyisi seç".
    let voteHTML = "";
    if (fit.user !== currentUser) {
      if (myVote && myVote.fitId === fit.id) {
        voteHTML = `<button type="button" class="unvote-button">✓ Oyun burada</button>`;
      } else {
        voteHTML = `<button type="button" class="vote-button">Günün en iyisi seç</button>`;
      }
    }

    // Kart: feed.html'deki elle yazılmış kartın aynısı, değişen yerlere veri konuyor
    const article = document.createElement("article");
    article.innerHTML = `
      <header>
        <img src="${user.avatar}" alt="${fit.user} profil fotoğrafı" width="40" height="40">
        <div>
          <a href="profile.html?user=${fit.user}">${fit.user}</a>
          <small>bugün ${fit.time}</small>
        </div>
      </header>

      <img src="${fit.photo}" alt="${fit.user} kombini" width="300">

      <p>${escapeHTML(fit.caption)}</p>
      ${ownerButtons}

      <p>
        ${voteHTML}
        <span>${voteCount} oy</span>
      </p>

      <section>
        <h3>Yorumlar</h3>
        ${commentsHTML}
        <form>
          <label for="comment-${fit.id}">Yorum yaz</label>
          <input type="text" id="comment-${fit.id}" name="comment" placeholder="Yorumun...">
          <button type="submit">Gönder</button>
          <p class="comment-error"></p>
        </form>
      </section>
    `;

    // --- Yorum işlevleri (bu kartın içindeki form ve butonlar) ---
    const form = article.querySelector("form");
    const input = article.querySelector("input");
    const commentError = article.querySelector(".comment-error");

    // Yorum ekleme: boşsa hata, değilse kaydet ve akışı yeniden çiz
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      const text = input.value.trim();
      if (text === "") {
        commentError.textContent = "Yorum boş olamaz.";
        return;
      }
      await addComment(fit.id, currentUser, text);
      showFeed();
    });

    // Yanıtla: kutuya "@kullanici " yaz (yanıt = başında @ olan normal yorum)
    article.querySelectorAll(".reply-button").forEach(function (button) {
      button.addEventListener("click", function () {
        input.value = "@" + button.dataset.user + " ";
        input.focus();
      });
    });

    // Sil: sadece kendi yorumlarında var; o yorumu sil ve akışı yeniden çiz
    article.querySelectorAll(".delete-button").forEach(function (button) {
      button.addEventListener("click", async function () {
        await deleteComment(button.dataset.id);
        showFeed();
      });
    });

    // --- Kendi kombinini düzenleme / silme ---
    // 🎥7️⃣ Plan 7. hafta "kendi kombininin açıklamasını düzenleme ve kombini silme".
    // Butonlar sadece kendi kartımda var; başkasının kartında editButton boş (null) olur, if'in içine girilmez.
    const editButton = article.querySelector(".edit-fit");
    const deleteFitButton = article.querySelector(".delete-fit");
    if (editButton) {
      // Düzenle: tarayıcının küçük penceresinde yeni açıklamayı sor; İptal'e basılırsa (null) bir şey yapma
      editButton.addEventListener("click", async function () {
        const newCaption = prompt("Yeni açıklama:", fit.caption);
        if (newCaption === null) return;
        await updateFit(fit.id, newCaption.trim());
        showFeed(); //guncel veriyi seede yazdıktan sonra sayfayı yeniliyor
      });

      // Sil: önce onay sor; Tamam'a basılırsa kombini (yorumları ve oylarıyla) sil
      deleteFitButton.addEventListener("click", async function () {
        if (!confirm("Bu kombin silinsin mi? Yorumları ve oyları da silinecek.")) return;
        await deleteFit(fit.id);
        showFeed();
      });
    }

    // --- Oy verme / geri alma ---
    // 🎥8️⃣ Plan 8. hafta "oylama (günde bir oy, kendi kombinine oy verilemez)".
    // Butonlar sadece başkasının kartında var; kartta hangisi yoksa o değişken boş (null) olur.
    // "Günün en iyisi seç": addVote bugünkü eski oyumu silip bu kombine yeni oy yazar.
    // "✓ Oyun burada": removeVote bugünkü oyumu siler. İkisinden sonra akış yeniden çizilir.
    const voteButton = article.querySelector(".vote-button");
    if (voteButton) {
      voteButton.addEventListener("click", async function () {
        await addVote(currentUser, fit.id);
        showFeed();
      });
    }
    const unvoteButton = article.querySelector(".unvote-button");
    if (unvoteButton) {
      unvoteButton.addEventListener("click", async function () {
        await removeVote(currentUser);
        showFeed();
      });
    }

    fitList.appendChild(article);   // kartı sayfaya ekle
  });
}

showFeed();


// --- Kombin paylaşma ---
// 🎥7️⃣ Plan 7. hafta "fotoğraf yükleyerek kombin ekleme (tür ve boyut doğrulamalı)".
// Fotoğraf seçilince: resim mi, 500 KB'tan küçük mü kontrol edilir; uygunsa kutuda önizlenir.
// Paylaş'a basınca: fotoğraf yoksa hata; varsa addFit ile kaydedilir, akış yeniden çizilir.
const fitForm = document.getElementById("fit-form");
const photoInput = document.getElementById("fit-photo");
const captionInput = document.getElementById("fit-caption");
const photoBox = document.getElementById("photo-box");
const fitError = document.getElementById("fit-error");
const emptyBoxHTML = photoBox.innerHTML;   // kutunun ilk hali (kamera + yazılar); sıfırlarken geri konur
const MAX_SIZE = 500 * 1024;               // 500 KB (bayt olarak)
let photoData = "";                        // seçilen fotoğrafın yazıya çevrilmiş hali (kaydedilecek olan)

// Fotoğraf seçilince: tür ve boyut kontrolü, uygunsa önizleme
photoInput.addEventListener("change", function () {
  const file = photoInput.files[0];
  photoData = "";
  fitError.textContent = "";
  photoBox.innerHTML = emptyBoxHTML;

  if (!file) return;   // pencere kapatıldı, dosya seçilmedi
  if (!file.type.startsWith("image/")) {
    fitError.textContent = "Sadece resim dosyası seçebilirsin.";
    photoInput.value = "";
    return;
  }
  if (file.size > MAX_SIZE) {
    fitError.textContent = "Fotoğraf çok büyük (en fazla 500 KB).";
    photoInput.value = "";
    return;
  }

  // Dosyayı localStorage'a yazılabilecek metne (base64) çevir; bitince kutuda göster
  const reader = new FileReader();
  reader.addEventListener("load", function () {
    photoData = reader.result;
    photoBox.innerHTML = `<img src="${photoData}" alt="Seçilen fotoğraf"><small>Değiştirmek için tıkla</small>`;
  });
  reader.readAsDataURL(file);
});

// Paylaş: fotoğraf yoksa hata; varsa kaydet, formu sıfırla, akışı yeniden çiz
fitForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  if (photoData === "") {
    fitError.textContent = "Önce bir fotoğraf seç.";
    return;
  }
  const currentUser = await getSession();
  await addFit(currentUser, photoData, captionInput.value.trim());
  fitForm.reset();
  photoData = "";
  photoBox.innerHTML = emptyBoxHTML;
  showFeed();
});


// ----------------------------------------------------------------------
// BİZİM YAZDIĞIMIZ FONKSİYONLAR
//   escapeHTML(metin)     kullanıcı yazısındaki < > işaretlerini zararsız yapar
//   showRanking()         🎥8️⃣ bugünün sıralama tablosunu (sadece oy alanlar) çizer; showFeed çağırır
//   showFeed()            bugünün kombinlerini kart olarak çizer, yorum ve oy butonlarını
//                         çalıştırır; yorum/kombin/oy eklenince, düzenlenince, silinince tekrar çağrılır
//   (isimsiz) change      🎥7️⃣ fotoğraf seçilince tür + boyut kontrolü ve önizleme
//   (isimsiz) submit      🎥7️⃣ Paylaş: fotoğraf seçildi mi, addFit, akışı yeniden çiz
//
// STORAGE.JS'TEN KULLANILANLAR
//   getFits, getUsers, getVotes, getComments, getSession, getToday,
//   addComment, deleteComment, addFit, updateFit, deleteFit (🎥7️⃣), addVote, removeVote, getRanking (🎥8️⃣)
//
// KULLANILAN HAZIR FONKSİYONLAR
//   document.getElementById("fit-list")  kartların konacağı yeri bulur
//   document.createElement("article")    yeni boş etiket üretir
//   eleman.appendChild(x)                x'i sayfaya, elemanın içine takar
//   article.querySelector(...)           sadece o kartın içinde bir etiket bulur
//   article.querySelectorAll(...)        o kartın içinde o class'tan hepsini bulur
//   addEventListener("submit" / "click") form gönderilince / butona tıklanınca çalıştırır
//   e.preventDefault()                   form sayfayı yenilemesin
//   liste.filter / find / forEach        bugünkü kombinleri, avatarı, her kartı ve yorumu işler
//   metin.trim()                         boş yorum kontrolü
//   metin.replaceAll(a, b)               escapeHTML'de işaretleri değiştirir
//   input.focus()                        imleci yorum kutusuna götürür
//   🎥7️⃣ input.files[0]                  dosya kutusunda seçilen dosya (yoksa undefined)
//   🎥7️⃣ file.type / file.size           dosyanın türü ("image/jpeg") / boyutu (bayt)
//   🎥7️⃣ metin.startsWith("image/")      metin bununla mı başlıyor (resim mi kontrolü)
//   🎥7️⃣ new FileReader()                dosyayı okuyan hazır araç
//   🎥7️⃣ reader.readAsDataURL(file)      dosyayı img src'ye konabilen metne çevirir;
//                                         bitince "load" olayı olur, sonuç reader.result'ta
//   🎥7️⃣ form.reset()                    formdaki kutuları boşaltır
//   🎥7️⃣ prompt("soru", "eski yazı")      küçük pencerede yazı sorar; Tamam → yazılan, İptal → null
//   🎥7️⃣ confirm("soru")                  Tamam / İptal penceresi; Tamam → true, İptal → false
//   🎥8️⃣ tr.className = "birinci"        etikete class verir (class="birinci" yazmakla aynı)
//   🎥9️⃣ liste.sort(...) + a.localeCompare(b)   listeyi yazıya göre sıralar (burada saat: "09:41" < "10:30")
//   .innerHTML, .textContent, .dataset, .length (fonksiyon değil, özellik)
//        içine HTML yaz / yazı yaz / data- bilgisini oku / kaç eleman var

// ----------------------------------------------------------------------
