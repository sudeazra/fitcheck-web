// FitCheck - giriş sayfası (index.html)de var sadec bu. session da htmlde yok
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
  await setSession(username); // kullanıcı adını currentuser olarak yazdım ve akısa gonderdim
  window.location.href = "feed.html";
});


// ----------------------------------------------------------------------
// BİZİM YAZDIĞIMIZ FONKSİYONLAR
//   Adı olan fonksiyon yok. addEventListener'a verilen function (e) { ... }
//   isimsiz fonksiyon; form gönderilince tarayıcı onu çağırır.
//
// STORAGE.JS'TEN KULLANILANLAR
//   getUser, setSession
//
// KULLANILAN HAZIR FONKSİYONLAR
//   document.getElementById("...")       id'si verilen etiketi bulur
//   form.addEventListener("submit", ...) form gönderilince fonksiyonu çalıştırır
//   e.preventDefault()                   formun kendi gönderilmesini durdurur
//   metin.trim()                         baştaki ve sondaki boşlukları siler
//   .value, .textContent, window.location.href (fonksiyon değil, özellik)
//                                        kutudaki yazı / etiketin yazısı / sayfa adresi
// ----------------------------------------------------------------------