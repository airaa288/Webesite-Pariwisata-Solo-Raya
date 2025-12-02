// =====================================================================
// FILE: js/kontak.js
// Fungsi: Menangani form "Kritik & Saran" (Halaman Kontak)
// =====================================================================

/* ===================================================================
    ELEMEN FORM KONTAK
   - Form memiliki id="form-kontak"
   - Input memiliki id="nama", "email", "pesan"
   - Elemen notifikasi memiliki id="alert-sukses"
   =================================================================== */
const form = document.getElementById("form-kontak");

if (form) {
  /* =================================================================
       MUAT ULANG DATA DARI sessionStorage
     - sessionStorage hanya bertahan selama tab/browser belum ditutup
     - tujuan: data tidak hilang saat berpindah halaman selama sesi
     ================================================================= */
  const simpan = sessionStorage.getItem("dataKontak");
  if (simpan) {
    try {
      const d = JSON.parse(simpan);
      document.getElementById("nama").value = d.nama || "";
      document.getElementById("email").value = d.email || "";
      document.getElementById("pesan").value = d.pesan || "";
    } catch (err) {
      console.error("Gagal memuat data kontak:", err);
    }
  }

  
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
      nama: document.getElementById("nama").value,
      email: document.getElementById("email").value,
      pesan: document.getElementById("pesan").value
    };

    
    sessionStorage.setItem("dataKontak", JSON.stringify(data));

    
    const alertBox = document.getElementById("alert-sukses");
    if (alertBox) {
      alertBox.textContent = "Terima kasih sudah mengirimkan saran atau pesanmu! 🌷";
      alertBox.classList.add("tampil");

      
      setTimeout(() => {
        alertBox.classList.remove("tampil");
      }, 3000);
    }

    
    form.reset();
  });
}
