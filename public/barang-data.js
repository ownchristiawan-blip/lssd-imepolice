// Data Daftar Barang Ilegal (barang yang wajib disita deputy).
// Tujuannya info sekilas: barang-barang ini jarang ditemukan, jadi deputy perlu kenal namanya supaya tidak kelewat disita.
// Tiap barang:
//   name = nama item persis seperti di inventory game
//   cat  = kategori, harus sama persis dengan salah satu nama di categories (di bawah)
//   img  = ikon item (opsional): "assets/barang/nama-file.png" atau link https://... Kosong = pakai inisial.
window.BARANG = {
  title: "Daftar Barang Ilegal",
  intro: "Barang-barang di bawah ini jarang ditemukan, jadi kenali namanya. Kalau ketemu saat menggeledah suspect atau kendaraan, sita sebagai barang bukti.",
  rules: [],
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
    { name: "Hack USB", cat: "Alat Kejahatan", img: "" },
    { name: "Micro Hack USB", cat: "Alat Kejahatan", img: "" },
    { name: "Thermite", cat: "Alat Kejahatan", img: "" },
    { name: "Lockpick", cat: "Alat Kejahatan", img: "" },
    { name: "Special Metal", cat: "Alat Kejahatan", img: "" },
    { name: "Fake Plate", cat: "Alat Kejahatan", img: "" },

    // ── Keycard ──
    { name: "Blue Keycard", cat: "Keycard", img: "" },
    { name: "Green Keycard", cat: "Keycard", img: "" },
    { name: "Gold Keycard", cat: "Keycard", img: "" },

    // ── Barang Curian ──
    { name: "Diamonds Box", cat: "Barang Curian", img: "" },
    { name: "Painting", cat: "Barang Curian", img: "" },
    { name: "Gold Bar", cat: "Barang Curian", img: "" },

    // ── Peralatan Narkoba ──
    { name: "Opium Oven", cat: "Peralatan Narkoba", img: "" },
    { name: "Cauldron Opium", cat: "Peralatan Narkoba", img: "" },
    { name: "Meth Cooking Table", cat: "Peralatan Narkoba", img: "" },
    { name: "Meth Oven", cat: "Peralatan Narkoba", img: "" },
    { name: "Bagging Table", cat: "Peralatan Narkoba", img: "" },
    { name: "Baggy", cat: "Peralatan Narkoba", img: "" },

    // ── Bahan Narkoba ──
    { name: "Acid", cat: "Bahan Narkoba", img: "" },
    { name: "Pseudo", cat: "Bahan Narkoba", img: "" },
    { name: "Phos", cat: "Bahan Narkoba", img: "" },
    { name: "Liquid Meth", cat: "Bahan Narkoba", img: "" },
    { name: "Poppy Seed", cat: "Bahan Narkoba", img: "" },
    { name: "Poppy", cat: "Bahan Narkoba", img: "" },
    { name: "Opium Base", cat: "Bahan Narkoba", img: "" },
    { name: "Morphine", cat: "Bahan Narkoba", img: "" },
    { name: "Cannabis Seed", cat: "Bahan Narkoba", img: "" },

    // ── Narkoba ──
    { name: "Weed", cat: "Narkoba", img: "" },
    { name: "Meth", cat: "Narkoba", img: "" },
    { name: "Opium", cat: "Narkoba", img: "" }
  ]
};
