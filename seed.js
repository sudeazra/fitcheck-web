//butun htmllerde var
// FitCheck - başlangıç (örnek) verisi
// Şifreler sadece demo içindir.
// yapı: içinde sadecde users ayrrayı olan bi nesne. said arrayin her indexi de 4 anahtarlı baska bi nesne. seed.users[x].bio gibi ulasılır.
// 🎥6️⃣ 6. hafta: users'a ek olarak fits (kombinler), comments (yorumlar), votes (oylar) eklendi.
//   Plan 6. hafta "akışın verilerden oluşturulması": akıştaki kartlar artık buradaki veriden üretilecek (feed.js).
//   Bu veri ilk açılışta storage.js tarafından localStorage'a kopyalanır; site ondan sonra localStorage'daki kopyayı kullanır.
//   Üç dizi birbirine id ile bağlı: yorum ve oydaki fitId → hangi kombine ait olduğu.
const SEED = {
  users: [
    { username: "sude",   password: "sude123",   bio: "Maximalist",           avatar: "images/sample-profilepic/pfp1.jpeg" },
    { username: "gece",   password: "gece123",   bio: "Siyah her şeye gider", avatar: "images/sample-profilepic/pfp2.jpeg" },
    { username: "zeynep", password: "zeynep123", bio: "Layering aşığı",       avatar: "images/sample-profilepic/pfp3.jpeg" },
    { username: "bahar",  password: "bahar123",  bio: "Pastel ve çiçekli",    avatar: "images/sample-profilepic/pfp4.jpeg" },
    { username: "cevat",  password: "cevat123",  bio: "Rahat ama özenli",     avatar: "images/sample-profilepic/pfp5.jpeg" },
    { username: "eylul",  password: "eylul123",  bio: "Vintage avcısı",       avatar: "images/sample-profilepic/pfp6.jpeg" },
    { username: "derin",  password: "derin123",  bio: "Minimalist",           avatar: "images/sample-profilepic/pfp7.jpeg" },
    { username: "ruya",   password: "ruya123",   bio: "Renkli çoraplar şart", avatar: "images/sample-profilepic/pfp8.jpeg" },
    { username: "oyku",   password: "oyku123",   bio: "Spor şık",             avatar: "images/sample-profilepic/pfp9.jpeg" },
    { username: "peri",   password: "peri123",   bio: "Takı koleksiyoncusu",  avatar: "images/sample-profilepic/pfp10.jpeg" }
  ],

  // 🎥6️⃣ Kombin paylaşımları (projenin CRUD veri türü).
  //   daysAgo: kaç gün önce paylaşıldı (0 = bugün, 1 = dün). Sabit tarih yerine bu var ki site hangi gün açılırsa açılsın
  //   akış dolu görünsün; storage.js yüklerken gerçek tarihe çevirir.
  //   Akış = daysAgo 0 olanlar (6. hafta), geçmiş = diğerleri (9. hafta). Her günün içinde saat sırasıyla yazıldı.
  fits: [
    // bugün (akışta görünenler)
    { id: "fit1",  user: "sude",   daysAgo: 0, time: "09:41", photo: "images/sample-fits/sample1.jpg",   caption: "Odak kolyelerde" },
    { id: "fit2",  user: "gece",   daysAgo: 0, time: "10:30", photo: "images/sample-fits/sample2.jpg",   caption: "Tepeden tırnağa siyah" },
    { id: "fit3",  user: "cevat",  daysAgo: 0, time: "11:15", photo: "images/sample-fits/sample5.jpg",   caption: "Okul kombini" },
    { id: "fit4",  user: "bahar",  daysAgo: 0, time: "13:05", photo: "images/sample-fits/sample4.jpg",   caption: "Baharı erken getirdim" },
    { id: "fit5",  user: "peri",   daysAgo: 0, time: "16:40", photo: "images/sample-fits/sample10.jpg",  caption: "Yeni yüzüklerim" },
    { id: "fit6",  user: "sude",   daysAgo: 0, time: "18:20", photo: "images/sample-fits/sample11.jpg",  caption: "Akşam için değiştirdim" },
    // dün
    { id: "fit7",  user: "sude",   daysAgo: 1, time: "10:05", photo: "images/sample-fits/sample12.jpg",  caption: "Hafta sonu brunch için" },
    { id: "fit8",  user: "zeynep", daysAgo: 1, time: "12:20", photo: "images/sample-fits/sample3.jpg",   caption: "Üç kat giydim, hiç üşümedim" },
    { id: "fit9",  user: "eylul",  daysAgo: 1, time: "15:45", photo: "images/sample-fits/sample6.jpg",   caption: "Annemin dolabından 90'lar ceketi" },
    // 2 gün önce
    { id: "fit10", user: "sude",   daysAgo: 2, time: "08:50", photo: "images/sample-fits/sample13.jpg",  caption: "Mor" },
    { id: "fit11", user: "ruya",   daysAgo: 2, time: "09:30", photo: "images/sample-fits/sample8.jpg",   caption: "Çoraplar yine sahnede" },
    { id: "fit12", user: "derin",  daysAgo: 2, time: "14:10", photo: "images/sample-fits/sample7.jpg",   caption: "Tek renk, temiz çizgi" },
    { id: "fit13", user: "oyku",   daysAgo: 2, time: "17:00", photo: "images/sample-fits/sample9.jpg",   caption: "Antrenmandan sonra kahve" },
    // 3 gün önce
    { id: "fit14", user: "cevat",  daysAgo: 3, time: "08:15", photo: "images/sample-fits/sample51.jpg",  caption: "Rahat pazartesi" },
    { id: "fit15", user: "gece",   daysAgo: 3, time: "11:40", photo: "images/sample-fits/sample21.jpg",  caption: "Siyah ama bu sefer deri" },
    { id: "fit16", user: "bahar",  daysAgo: 3, time: "13:25", photo: "images/sample-fits/sample41.jpg",  caption: "Çiçekli elbise günü" },
    { id: "fit17", user: "peri",   daysAgo: 3, time: "19:10", photo: "images/sample-fits/sample101.jpg", caption: "Bileklikleri üst üste taktım" }
  ],

  // 🎥6️⃣ Yorumlar. fitId: yorumun yazıldığı kombin. Yanıt = başı @kullanici ile başlayan normal yorum (iç içe değil).
  //   Plan 6. hafta "yorumlar: ekleme, listeleme, kendi yorumunu silme, @kullanıcı ile yanıtlama" bu veriyle çalışır.
  comments: [
    { id: "c1",  fitId: "fit1",  user: "cevat",  text: "fena" },
    { id: "c2",  fitId: "fit1",  user: "zeynep", text: "cok iyi layerlamıssın" },
    { id: "c3",  fitId: "fit1",  user: "sude",   text: "@zeynep saol yavrum" },
    { id: "c4",  fitId: "fit2",  user: "derin",  text: "siyahın en güzel hali" },
    { id: "c5",  fitId: "fit3",  user: "sude",   text: "waow" },
    { id: "c6",  fitId: "fit4",  user: "eylul",  text: "o etek nereden??" },
    { id: "c7",  fitId: "fit4",  user: "bahar",  text: "@eylul vintage pazarından :)" },
    { id: "c8",  fitId: "fit7",  user: "gece",   text: "renkler cok iyi olmus" },
    { id: "c9",  fitId: "fit7",  user: "cevat",  text: "bugunun kazananı belli" },
    { id: "c10", fitId: "fit7",  user: "sude",   text: "@cevat diyosunn" },
    { id: "c11", fitId: "fit11", user: "oyku",   text: "bu coraplar efsane" },
    { id: "c12", fitId: "fit16", user: "ruya",   text: "cicekler tam sana gore" }
  ],

  // 🎥6️⃣ Oylar. Kartta "3 oy" diye sayı saklanmıyor; oy sayısı bu kayıtlar sayılarak bulunur.
  //   Kimin oy verdiği bilinmeli çünkü 8. haftadaki kurallar buna bakacak: günde 1 oy, kendi kombinine oy yok.
  //   Veri bu kurallara uyuyor: her gün herkes en fazla 1 oy vermiş, kimse kendine vermemiş.
  //   Günün kazananı saklanmıyor, oylardan hesaplanacak (8. hafta): dün fit7 (sude, 4 oy), 2 gün önce fit11 (ruya), 3 gün önce fit16 (bahar).
  votes: [
    // bugün: fit1 3 oy, fit3 1 oy, fit6 1 oy (sıralama tablosundaki sayılarla aynı)
    { voter: "zeynep", fitId: "fit1",  daysAgo: 0 },
    { voter: "cevat",  fitId: "fit1",  daysAgo: 0 },
    { voter: "gece",   fitId: "fit1",  daysAgo: 0 },
    { voter: "sude",   fitId: "fit3",  daysAgo: 0 },
    { voter: "bahar",  fitId: "fit6",  daysAgo: 0 },
    // dün: fit7 4 oy (kazanan), fit8 2 oy, fit9 1 oy
    { voter: "gece",   fitId: "fit7",  daysAgo: 1 },
    { voter: "cevat",  fitId: "fit7",  daysAgo: 1 },
    { voter: "zeynep", fitId: "fit7",  daysAgo: 1 },
    { voter: "derin",  fitId: "fit7",  daysAgo: 1 },
    { voter: "bahar",  fitId: "fit8",  daysAgo: 1 },
    { voter: "oyku",   fitId: "fit8",  daysAgo: 1 },
    { voter: "ruya",   fitId: "fit9",  daysAgo: 1 },
    // 2 gün önce: fit11 3 oy (kazanan), fit10 1 oy, fit12 1 oy
    { voter: "sude",   fitId: "fit11", daysAgo: 2 },
    { voter: "eylul",  fitId: "fit11", daysAgo: 2 },
    { voter: "cevat",  fitId: "fit11", daysAgo: 2 },
    { voter: "peri",   fitId: "fit10", daysAgo: 2 },
    { voter: "gece",   fitId: "fit12", daysAgo: 2 },
    // 3 gün önce: fit16 3 oy (kazanan), fit14 2 oy, fit15 1 oy
    { voter: "sude",   fitId: "fit16", daysAgo: 3 },
    { voter: "peri",   fitId: "fit16", daysAgo: 3 },
    { voter: "eylul",  fitId: "fit16", daysAgo: 3 },
    { voter: "zeynep", fitId: "fit14", daysAgo: 3 },
    { voter: "derin",  fitId: "fit14", daysAgo: 3 },
    { voter: "oyku",   fitId: "fit15", daysAgo: 3 }
  ]
};

// ----------------------------------------------------------------------
// FONKSİYONLAR
// Bu dosyada fonksiyon yok, sadece veri var:
//   SEED = { users, fits, comments, votes }
//   storage.js ilk açılışta bu veriyi localStorage'a kopyalıyor.
// ----------------------------------------------------------------------