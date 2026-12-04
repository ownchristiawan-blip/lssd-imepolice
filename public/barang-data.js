// Data Daftar Barang Ilegal (barang yang boleh disita deputy).
// Tiap barang:
//   name   = nama item persis seperti di inventory game
//   cat    = kategori, harus sama persis dengan salah satu nama di categories (di bawah)
//   weight = berat di inventory (mis. "100g", "2.50kg"). Kosongkan "" kalau belum tahu.
//   img    = ikon item (opsional): "assets/barang/nama-file.png" atau link https://... Kosong = pakai inisial.
//   desc   = penjelasan singkat barang itu apa
//   seize  = catatan penyitaan (apa yang dilakukan deputy)
//   charge = pasal / denda terkait. Kosong "" = tampil "Belum diisi". ISI SESUAI PENAL CODE SERVER.
window.BARANG = {
  title: "Daftar Barang Ilegal",
  intro: "Barang-barang di bawah ini tergolong ilegal dan boleh disita saat ditemukan pada suspect, kendaraan, atau lokasi kejadian. Cari nama barang atau saring per kategori.",
  rules: [
    "Dokumentasikan barang bukti (foto, jumlah, lokasi ditemukan) sebelum disita.",
    "Catat semua barang yang disita di laporan penangkapan.",
    "Pasal dan denda tiap barang mengikuti Penal Code server. Kolom yang masih \"Belum diisi\" akan dilengkapi."
  ],
  // Nama kategori + warna kartunya. Urutan di sini = urutan tampil di halaman.
  categories: [
    { name: "Alat Kejahatan", color: "#7a3b2e" },
    { name: "Keycard", color: "#2f4f7a" },
    { name: "Barang Curian", color: "#8a6a12" },
    { name: "Peralatan Narkoba", color: "#4a3f6b" },
    { name: "Bahan Narkoba", color: "#2e6359" },
    { name: "Narkoba", color: "#7a1f3d" }
  ],
  items: [
    // ── Alat Kejahatan ──
    { name: "Hack USB", cat: "Alat Kejahatan", weight: "100g", img: "",
      desc: "USB peretas untuk membobol sistem keamanan saat perampokan.",
      seize: "Sita sebagai barang bukti alat perampokan.", charge: "" },
    { name: "Micro Hack USB", cat: "Alat Kejahatan", weight: "100g", img: "",
      desc: "Versi kecil Hack USB, dipakai untuk meretas perangkat atau sistem keamanan.",
      seize: "Sita sebagai barang bukti alat perampokan.", charge: "" },
    { name: "Thermite", cat: "Alat Kejahatan", weight: "1.05kg", img: "",
      desc: "Bahan pembakar untuk melelehkan kunci, pintu besi, atau panel keamanan.",
      seize: "Sita. Bahan berbahaya, simpan terpisah dari barang bukti lain.", charge: "" },
    { name: "Lockpick", cat: "Alat Kejahatan", weight: "160g", img: "",
      desc: "Alat pembuka kunci tanpa kunci asli, biasa dipakai untuk mencuri kendaraan atau membobol pintu.",
      seize: "Sita sebagai barang bukti alat pencurian.", charge: "" },
    { name: "Special Metal", cat: "Alat Kejahatan", weight: "20g", img: "",
      desc: "Material khusus yang tidak dijual bebas, terkait pembuatan alat ilegal.",
      seize: "Sita sebagai barang bukti.", charge: "" },
    { name: "Fake Plate", cat: "Alat Kejahatan", weight: "200g", img: "",
      desc: "Plat nomor palsu untuk menyamarkan identitas kendaraan.",
      seize: "Sita. Cek plat asli kendaraan dan catat keduanya di laporan.", charge: "" },

    // ── Keycard ──
    { name: "Blue Keycard", cat: "Keycard", weight: "10g", img: "",
      desc: "Kartu akses curian untuk membuka pintu atau area terbatas saat perampokan.",
      seize: "Sita sebagai barang bukti alat perampokan.", charge: "" },
    { name: "Green Keycard", cat: "Keycard", weight: "10g", img: "",
      desc: "Kartu akses curian untuk membuka pintu atau area terbatas saat perampokan.",
      seize: "Sita sebagai barang bukti alat perampokan.", charge: "" },
    { name: "Gold Keycard", cat: "Keycard", weight: "10g", img: "",
      desc: "Kartu akses curian untuk membuka pintu atau area terbatas saat perampokan.",
      seize: "Sita sebagai barang bukti alat perampokan.", charge: "" },

    // ── Barang Curian ──
    { name: "Diamonds Box", cat: "Barang Curian", weight: "400g", img: "",
      desc: "Kotak berisi berlian, hasil perampokan.",
      seize: "Sita sebagai barang bukti hasil kejahatan.", charge: "" },
    { name: "Painting", cat: "Barang Curian", weight: "100g", img: "",
      desc: "Lukisan curian, hasil perampokan.",
      seize: "Sita sebagai barang bukti hasil kejahatan.", charge: "" },
    { name: "Gold Bar", cat: "Barang Curian", weight: "2.50kg", img: "",
      desc: "Batangan emas, hasil perampokan.",
      seize: "Sita sebagai barang bukti hasil kejahatan. Catat jumlah batangan.", charge: "" },

    // ── Peralatan Narkoba ──
    { name: "Opium Oven", cat: "Peralatan Narkoba", weight: "2.50kg", img: "",
      desc: "Oven untuk mengolah opium.",
      seize: "Sita sebagai barang bukti produksi narkoba.", charge: "" },
    { name: "Cauldron Opium", cat: "Peralatan Narkoba", weight: "500g", img: "",
      desc: "Panci untuk memasak bahan opium.",
      seize: "Sita sebagai barang bukti produksi narkoba.", charge: "" },
    { name: "Meth Cooking Table", cat: "Peralatan Narkoba", weight: "1.00kg", img: "",
      desc: "Meja peracikan untuk memasak meth.",
      seize: "Sita sebagai barang bukti produksi narkoba.", charge: "" },
    { name: "Meth Oven", cat: "Peralatan Narkoba", weight: "2.50kg", img: "",
      desc: "Oven untuk mengolah meth.",
      seize: "Sita sebagai barang bukti produksi narkoba.", charge: "" },
    { name: "Bagging Table", cat: "Peralatan Narkoba", weight: "1.00kg", img: "",
      desc: "Meja untuk mengemas narkoba ke dalam paket kecil.",
      seize: "Sita sebagai barang bukti produksi dan pengedaran narkoba.", charge: "" },
    { name: "Baggy", cat: "Peralatan Narkoba", weight: "50g", img: "",
      desc: "Plastik kecil untuk mengemas narkoba.",
      seize: "Sita bila ditemukan bersama narkoba atau bahan narkoba.", charge: "" },

    // ── Bahan Narkoba ──
    { name: "Acid", cat: "Bahan Narkoba", weight: "415g", img: "",
      desc: "Bahan kimia untuk produksi meth.",
      seize: "Sita sebagai barang bukti produksi narkoba.", charge: "" },
    { name: "Pseudo", cat: "Bahan Narkoba", weight: "415g", img: "",
      desc: "Pseudoephedrine, bahan baku meth.",
      seize: "Sita sebagai barang bukti produksi narkoba.", charge: "" },
    { name: "Phos", cat: "Bahan Narkoba", weight: "415g", img: "",
      desc: "Bahan kimia (phosphorus) untuk produksi meth.",
      seize: "Sita sebagai barang bukti produksi narkoba.", charge: "" },
    { name: "Liquid Meth", cat: "Bahan Narkoba", weight: "10g", img: "",
      desc: "Meth setengah jadi dalam bentuk cair, sebelum diolah menjadi kristal.",
      seize: "Sita sebagai barang bukti produksi narkoba.", charge: "" },
    { name: "Poppy Seed", cat: "Bahan Narkoba", weight: "10g", img: "",
      desc: "Bibit tanaman poppy, bahan awal opium.",
      seize: "Sita sebagai barang bukti.", charge: "" },
    { name: "Poppy", cat: "Bahan Narkoba", weight: "1.00kg", img: "",
      desc: "Tanaman poppy hasil panen, bahan baku opium.",
      seize: "Sita sebagai barang bukti produksi narkoba.", charge: "" },
    { name: "Opium Base", cat: "Bahan Narkoba", weight: "", img: "",
      desc: "Opium setengah jadi, sebelum diolah menjadi opium siap pakai.",
      seize: "Sita sebagai barang bukti produksi narkoba.", charge: "" },
    { name: "Morphine", cat: "Bahan Narkoba", weight: "440g", img: "",
      desc: "Morfin, turunan opium.",
      seize: "Sita sebagai barang bukti narkoba.", charge: "" },
    { name: "Cannabis Seed", cat: "Bahan Narkoba", weight: "2g", img: "",
      desc: "Bibit ganja.",
      seize: "Sita sebagai barang bukti.", charge: "" },

    // ── Narkoba ──
    { name: "Weed", cat: "Narkoba", weight: "35g", img: "",
      desc: "Ganja siap pakai / siap edar.",
      seize: "Sita. Catat jumlah yang ditemukan.", charge: "" },
    { name: "Meth", cat: "Narkoba", weight: "200g", img: "",
      desc: "Methamphetamine siap pakai / siap edar.",
      seize: "Sita. Catat jumlah yang ditemukan.", charge: "" },
    { name: "Opium", cat: "Narkoba", weight: "", img: "",
      desc: "Opium siap pakai / siap edar.",
      seize: "Sita. Catat jumlah yang ditemukan.", charge: "" }
  ]
};
