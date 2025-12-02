// ================================================================
//   DATA WISATA – Menggunakan array of object
//   (Sesuai ketentuan: "Gunakan array/objek JavaScript sebagai sumber data")
// ================================================================

const dataWisata = [
  {
    id: 1,
    nama: "Keraton Surakarta Hadiningrat",
    lokasi: "Kota Surakarta, Jawa Tengah",
    kategori: "Sejarah & Budaya",
    deskripsi:
      "Istana resmi Kasunanan Surakarta yang menjadi ikon sejarah dan budaya kota Solo. Pengunjung dapat melihat arsitektur khas Jawa dan berbagai koleksi peninggalan kerajaan.",
    gambar: "images/Museum Keraton Surakarta 2.jpeg",
    gambarDetail: "images/Museum Keraton Surakarta 1.jpeg"
  },

  {
    id: 2,
    nama: "Pura Mangkunegaran",
    lokasi: "Kota Surakarta, Jawa Tengah",
    kategori: "Sejarah & Budaya",
    deskripsi:
      "Pura bersejarah peninggalan Kadipaten Mangkunegaran. Wisatawan dapat berkeliling dengan pemandu untuk mengetahui kisah dan nilai budaya yang tersimpan di dalamnya.",
    gambar: "images/Pura Mangkunegaran 1.jpeg",
    gambarDetail: "images/Pura Mangkunegaran 2.jpeg"
  },

  {
    id: 3,
    nama: "Masjid Raya Sheikh Zayed",
    lokasi: "Gilingan, Banjarsari, Surakarta",
    kategori: "Sejarah & Budaya",
    deskripsi:
      "Replika megah dari Masjid Sheikh Zayed di Abu Dhabi. Menjadi ikon wisata religi dan budaya baru yang memadukan kemegahan arsitektur Timur Tengah dengan nuansa Solo.",
    gambar: "images/Masjid Sheikh zayed 1.jpeg",
    gambarDetail: "images/Masjid Sheikh zayed 2.jpeg"
  },

  {
    id: 4,
    nama: "Museum Batik Danar Hadi",
    lokasi: "Slamet Riyadi, Kota Surakarta",
    kategori: "Edukasi & Modern",
    deskripsi:
      "Salah satu museum batik terbesar di Indonesia yang menyimpan berbagai koleksi batik unik dari berbagai daerah. Pengunjung dapat belajar sejarah dan proses pembuatan batik secara langsung.",
    gambar: "images/Batik Danar Hadi Museum (Solo) 2.jpeg",
    gambarDetail: "images/Batik Danar Hadi Museum (Solo) 1.jpeg"
  },

  {
    id: 5,
    nama: "Solo Safari",
    lokasi: "Jebres, Kota Surakarta",
    kategori: "Alam & Rekreasi",
    deskripsi:
      "Revitalisasi dari Taman Satwa Taru Jurug dengan konsep baru yang modern dan edukatif. Cocok untuk liburan keluarga sekaligus mengenal berbagai satwa dari dekat.",
    gambar: "images/Solo Safari 1.jpeg",
    gambarDetail: "images/Solo Safari 2.webp"
  },

  {
    id: 6,
    nama: "Grojogan Sewu Tawangmangu",
    lokasi: "Tawangmangu, Kabupaten Karanganyar",
    kategori: "Alam & Rekreasi",
    deskripsi:
      "Air terjun memukau di kawasan pegunungan sekitar 1,5 jam dari pusat kota Solo. Menawarkan udara sejuk, pemandangan indah, dan suasana alam yang menenangkan.",
    gambar: "images/Grojogan Sewu 1.jpeg",
    gambarDetail: "images/Grojogan Sewu 2.jpeg"
  },

  {
    id: 99,
    nama: "Kampoeng Batik Laweyan",
    lokasi: "Jl. Dr. Rajiman No.521, Laweyan, Surakarta",
    kategori: "Edukasi & Modern",
    deskripsi:
      "Kampoeng Batik Laweyan adalah kawasan wisata dan cagar budaya di Solo yang menjadi salah satu sentra batik tertua di Indonesia. Kawasan ini terkenal dengan sejarah industri batiknya sejak abad ke-14, serta memiliki arsitektur kuno khas kampung batik.",
    gambar: "images/Kampoeng Batik Laweyan 1.jpg",
    gambarDetail: "images/Kampoeng Batik Laweyan 2.jpg"
  },

  {
    id: 100,
    nama: "Taman Balekambang",
    lokasi: "Jalan Balekambang No.1, Manahan, Banjarsari, Surakarta",
    kategori: "Alam & Rekreasi",
    deskripsi:
      "Taman Balekambang adalah taman kota yang dibangun oleh Mangkunegara VII pada tahun 1921 sebagai persembahan untuk kedua putrinya. Kini menjadi ruang terbuka hijau untuk rekreasi, edukasi, seni budaya, dan dilengkapi danau serta koleksi satwa seperti rusa dan angsa.",
    gambar: "images/taman balekambang 2.jpg",
    gambarDetail: "images/taman balekambang 1.webp"
  }
];

// ================================================================
//  Bagian ini dipanggil oleh main.js untuk ditampilkan ke card
//   Sesuai ketentuan: "Gunakan DOM JS untuk menampilkan card secara dinamis"
// ================================================================
