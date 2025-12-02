// =====================================================================
// FILE: js/main.js
// Fungsi: Menampilkan daftar wisata di welcome.html
//         + Pencarian
//         + Filter kategori
//         + Popup/detail wisata
//         + Favorite (localStorage)
//         + Login (modal + header)
// =====================================================================



if (location.pathname.includes("index.html") && performance.navigation.type === 1) {
  window.location.href = "welcome.html";
}


const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function safeText(el, text) {
  if (!el) return;
  el.textContent = text;
}


const container = document.getElementById("wisata-container");
const searchInput = document.getElementById("search");
const kategoriBtns = document?.querySelectorAll?.(".kategori-btn") || [];


// ============================
// FAVORITE (LocalStorage)
// ============================
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];


const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalImg2 = document.getElementById("modalImg2");
const modalNama = document.getElementById("modalNama");
const modalLokasi = document.getElementById("modalLokasi");
const modalDesk = document.getElementById("modalDesk");
const closeModal = document.getElementById("closeModal");


// ===================
// BUAT CARD WISATA
// ===================
function buatCard(w) {
  const card = document.createElement("div");
  card.className = "card";

  const isFav = favorites.includes(w.nama);

  card.innerHTML = `
    <img src="${w.gambar}" alt="${w.nama}">
    <h3>${w.nama}</h3>
    <p>${w.lokasi}</p>

    <div class="btns">
      <button class="detail" data-id="${w.id}">Detail</button>
      <button class="fav" data-nama="${w.nama}">
        ${isFav ? "★ Unfavorite" : "☆ Favorite"}
      </button>
    </div>
  `;

  return card;
}



// =====================
// TAMPILKAN WISATA
// =====================
function tampilkanWisata(list) {
  if (!container) return;

  container.innerHTML = "";

  if (!list || list.length === 0) {
    container.innerHTML = "<p>Wisata tidak ditemukan.</p>";
    return;
  }

  list.forEach(w => container.appendChild(buatCard(w)));
}

if (container && typeof dataWisata !== "undefined") {
  tampilkanWisata(dataWisata);
}



// =============
// PENCARIAN
// =============
if (searchInput && typeof dataWisata !== "undefined") {
  searchInput.addEventListener("input", function () {
    const keyword = this.value.toLowerCase();

    const hasil = dataWisata.filter(w =>
      w.nama.toLowerCase().includes(keyword)
    );

    tampilkanWisata(hasil);
  });
}



// ===================
// FILTER KATEGORI
// ===================
kategoriBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    kategoriBtns.forEach(b => b.classList.remove("aktif"));
    btn.classList.add("aktif");

    const kategori = btn.textContent.trim();

    const hasil =
      kategori === "Semua"
        ? dataWisata
        : dataWisata.filter(w => w.kategori === kategori);

    tampilkanWisata(hasil);
  });
});

// =======================
// POPUP DETAIL WISATA
// =======================
document.addEventListener("click", (e) => {
  const detailBtn = e.target.closest(".detail");
  if (!detailBtn) return;

  const id = detailBtn.dataset.id;
  if (typeof dataWisata === "undefined") return;

  const w = dataWisata.find(x => String(x.id) === String(id));
  if (!w) return;

  if (modalImg) modalImg.src = w.gambar;
  safeText(modalNama, w.nama);
  safeText(modalLokasi, "Lokasi: " + w.lokasi);
  safeText(modalDesk, w.deskripsi);

  if (modalImg2) {
    if (w.gambarDetail) {
      modalImg2.src = w.gambarDetail;
      modalImg2.style.display = "block";
    } else {
      modalImg2.style.display = "none";
    }
  }

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
});


if (closeModal) {
  closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  });
}

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }
});



// =================
// NOTIF FAVORITE
// =================
function showNotif(text) {
  const notif = document.getElementById("notif-fav");
  if (!notif) return;

  notif.textContent = text;
  notif.classList.add("show");

  setTimeout(() => {
    notif.classList.remove("show");
  }, 2200);
}


function notifFavoriteHapus(nama) {
  const notif = document.createElement("div");
  notif.className = "notif-fav show";
  notif.innerText = `❌ "${nama}" dihapus dari favorite`;

  document.body.appendChild(notif);

  setTimeout(() => {
    notif.classList.remove("show");
    setTimeout(() => notif.remove(), 400);
  }, 1800);
}


document.addEventListener("click", (e) => {
  const favBtn = e.target.closest(".fav");
  if (!favBtn) return;

  if (location.pathname.includes("favorite.html")) return;

  const nama = favBtn.dataset.nama;

  if (!favorites.includes(nama)) {
    favorites.push(nama);
    showNotif(`"${nama}" ditambahkan ✔`);
  } else {
    favorites = favorites.filter(f => f !== nama);
    showNotif(`"${nama}" dihapus ❌`);
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));
  simpanFavoriteKeHalaman();

  const activeKategori =
    document.querySelector(".kategori-btn.aktif")?.textContent || "Semua";

  const list =
    activeKategori === "Semua"
      ? dataWisata
      : dataWisata.filter(w => w.kategori === activeKategori);

  tampilkanWisata(list);
});

// =====================================================================
// SIMPAN favorite Wisata (data lengkap tempat wisata)
// =====================================================================
function simpanFavoriteKeHalaman() {
  if (typeof dataWisata === "undefined") return;

  const favData = dataWisata.filter(w => favorites.includes(w.nama));
  localStorage.setItem("favoriteWisata", JSON.stringify(favData));
}


// ============================
// RENDER HALAMAN FAVORITE
// ============================
function renderFavoritePage() {
  const favContainer = document.getElementById("favorite-container");
  if (!favContainer) return;

  const favData = JSON.parse(localStorage.getItem("favoriteWisata")) || [];

  if (favData.length === 0) {
    favContainer.innerHTML = `
      <p style="text-align:center; margin-top:20px;">Belum ada favorite.</p>
    `;
    return;
  }

  favContainer.innerHTML = favData.map(item => `
    <div class="card" style="margin-bottom:20px;">
      <img src="${item.gambar}">
      <h3>${item.nama}</h3>
      <p>${item.lokasi}</p>

      <div class="btns">
        <button class="detail" data-id="${item.id}">Detail</button>
        <button class="fav" data-nama="${item.nama}">Hapus</button>
      </div>
    </div>
  `).join("");
}



if (location.pathname.includes("favorite.html")) {
  document.addEventListener("click", (e) => {
    const hapusBtn = e.target.closest(".fav");
    if (!hapusBtn) return;

    const nama = hapusBtn.dataset.nama;

    favorites = favorites.filter(f => f !== nama);
    localStorage.setItem("favorites", JSON.stringify(favorites));

    simpanFavoriteKeHalaman();
    renderFavoritePage();

    
    notifFavoriteHapus(nama);

  }, true);
}


// =================
// LOGIN SYSTEM
// =================
let userLogin = localStorage.getItem("userLogin") || null;
let pendingFavorite = null;

function cekLogin() {
  return !!userLogin;
}



document.addEventListener("click", function intercept(e) {
  if (location.pathname.includes("favorite.html")) return;

  const el = e.target.closest(".fav");
  if (!el) return;

  if (cekLogin()) return;

  e.preventDefault();
  e.stopImmediatePropagation();

  pendingFavorite = el.dataset.nama;

  const loginModal = document.getElementById("loginModal");
  loginModal.classList.remove("hidden");
  loginModal.style.pointerEvents = "auto";

  const u = document.getElementById("loginUsername");
  if (u) u.focus();
}, true);


function attachLoginModalHandlers() {
  const closeLoginBtn = document.getElementById("closeLogin");
  if (closeLoginBtn) {
    closeLoginBtn.addEventListener("click", () => {
      const m = document.getElementById("loginModal");
      m.classList.add("hidden");
      m.style.pointerEvents = "none";
    });
  }

  const loginBtn = document.getElementById("loginBtn");
  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      const username = document.getElementById("loginUsername").value.trim();
      const password = document.getElementById("loginPassword").value.trim();

      if (!username || !password) {
        alert("Isi username & password dulu.");
        return;
      }

      userLogin = username;
      localStorage.setItem("userLogin", userLogin);

      const m = document.getElementById("loginModal");
      m.classList.add("hidden");
      m.style.pointerEvents = "none";

      const notif = document.getElementById("loginNotif");
      notif.classList.remove("hidden");
      notif.classList.add("show");
      setTimeout(() => {
        notif.classList.remove("show");
        setTimeout(() => notif.classList.add("hidden"), 300);
      }, 2000);

      renderAuthInNav();

      if (pendingFavorite) {
        if (!favorites.includes(pendingFavorite)) {
          favorites.push(pendingFavorite);
          localStorage.setItem("favorites", JSON.stringify(favorites));
          simpanFavoriteKeHalaman();
          showNotif(`"${pendingFavorite}" ditambahkan ✔`);
        }

        if (typeof tampilkanWisata === "function") {
          tampilkanWisata(dataWisata);
        }

        pendingFavorite = null;
      }
    });
  }
}


function renderAuthInNav() {
  const nav = document.querySelector("header nav");
  if (!nav) return;

  const existing = document.getElementById("auth-area");
  if (existing) existing.remove();

  const auth = document.createElement("div");
  auth.id = "auth-area";
  auth.style.display = "inline-flex";
  auth.style.gap = "8px";
  auth.style.marginLeft = "12px";

  if (cekLogin()) {
    const name = document.createElement("span");
    name.textContent = userLogin;

    const logoutBtn = document.createElement("button");
    logoutBtn.textContent = "Logout";
    logoutBtn.addEventListener("click", () => {
      userLogin = null;
      localStorage.removeItem("userLogin");
      renderAuthInNav();
    });

    auth.appendChild(name);
    auth.appendChild(logoutBtn);

  } else {
    const loginTrigger = document.createElement("button");
    loginTrigger.textContent = "Login";

    loginTrigger.addEventListener("click", () => {
      const m = document.getElementById("loginModal");
      m.classList.remove("hidden");
      m.style.pointerEvents = "auto";

      const u = document.getElementById("loginUsername");
      if (u) u.focus();
    });

    auth.appendChild(loginTrigger);
  }

  nav.appendChild(auth);
}


window.addEventListener("DOMContentLoaded", () => {
  attachLoginModalHandlers();
  renderAuthInNav();

  if (document.getElementById("favorite-container")) {
    simpanFavoriteKeHalaman();
    renderFavoritePage();
  }
});

