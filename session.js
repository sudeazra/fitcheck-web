// FitCheck - oturum kontrolü ve çıkış (feed, profile, history) 3 sayfada da lazımdı

// Giriş yapılmamışsa giriş sayfasına gönder/ (koruma)
async function checkSession() {
  const currentUser = await getSession();
  if (currentUser === null) {
    window.location.href = "index.html";
  }
}

checkSession();

// Çıkış linki: oturumu kapat, giriş sayfasına dön
const logoutLink = document.getElementById("logout-link");

logoutLink.addEventListener("click", async function (e) {
  e.preventDefault(); // linkin hemen sayfa değiştirmesini durdur
  await clearSession();
  window.location.href = "index.html";
});


// ----------------------------------------------------------------------
// BİZİM YAZDIĞIMIZ FONKSİYONLAR
//   checkSession()        giriş yapılmamışsa index.html'e gönderir
//
// STORAGE.JS'TEN KULLANILANLAR
//   getSession, clearSession
//
// KULLANILAN HAZIR FONKSİYONLAR
//   document.getElementById("...")       Çıkış linkini bulur
//   link.addEventListener("click", ...)  linke tıklanınca fonksiyonu çalıştırır
//   e.preventDefault()                   linkin hemen sayfa değiştirmesini durdurur
//   window.location.href (özellik)       sayfayı index.html'e götürür
// ----------------------------------------------------------------------