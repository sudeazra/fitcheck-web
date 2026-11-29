// FitCheck - veri katmanı
// Veriyle ilgili bütün işler bu dosyada; sayfa kodları localStorage'a doğrudan dokunmaz.
// Fonksiyonlar async: ileride veritabanına geçilirse sadece bu dosya değişir.

// İlk açılış: localStorage'da kullanıcılar yoksa örnek veriyi (SEED) kopyala
if (localStorage.getItem("users") === null) {
  localStorage.setItem("users", JSON.stringify(SEED.users));
}

// --- Kullanıcılar ---

// Bütün kullanıcıları döndürür
async function getUsers() {
  return JSON.parse(localStorage.getItem("users"));
}

// Kullanıcı adına göre tek kullanıcıyı döndürür (yoksa undefined)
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
