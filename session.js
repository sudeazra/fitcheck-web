// FitCheck - oturum kontrolü ve çıkış (feed, profile, history)

// Giriş yapılmamışsa giriş sayfasına gönder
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
