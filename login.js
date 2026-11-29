// FitCheck - giriş sayfası (index.html)
// Giriş formunu JavaScript ile doğrular, doğruysa oturumu açıp akışa gönderir.

const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

loginForm.addEventListener("submit", async function (e) {
  e.preventDefault(); // formun kendi kendine gönderilmesini durdur

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  // 1. kontrol: boş alan
  if (username === "" || password === "") {
    loginError.textContent = "Kullanıcı adı ve şifre boş bırakılamaz.";
    return;
  }

  // 2. kontrol: kullanıcı var mı, şifre doğru mu
  const user = await getUser(username);
  if (user === undefined || user.password !== password) {
    loginError.textContent = "Kullanıcı adı veya şifre hatalı.";
    return;
  }

  // Doğru: oturumu aç, akışa git
  await setSession(username);
  window.location.href = "feed.html";
});
