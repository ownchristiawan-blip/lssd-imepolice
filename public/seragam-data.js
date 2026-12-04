// Data Panduan Seragam. Komponen di bawah masih placeholder: ganti "Isi nama / ID" dengan data pakaian server.
// Tiap seragam punya daftar komponen terpisah untuk Pria (male) dan Wanita (female).
// Foto: img = foto seragam (Pria, juga dipakai Wanita kalau imgFemale kosong). imgFemale = foto versi Wanita (opsional).
// Isi dengan "assets/seragam/nama-file.jpg" (file ditaruh di folder public/assets/seragam) atau link https://...
// ranks = keterangan kecil di samping nama kategori (mis. hari berlaku). Sabtu–Minggu bebas, jadi tidak dibuatkan seragam.
window.SERAGAM = {
  title: "Panduan Seragam",
  intro: "Pakai seragam sesuai kategori dan hari tugas. Pilih jenis kelamin karakter untuk melihat komponen pakaiannya.",
  rules: ["Sabtu–Minggu: seragam bebas, direkomendasikan untuk menggunakan atribut divisi.", "Seragam dikenakan lengkap saat on duty."],
  divisions: ["Patrol", "Formal"],
  uniforms: [
    { name: "Patrol Senin–Rabu", division: "Patrol", ranks: "Berlaku Senin–Rabu", color: "#1b4d34", img: "https://r2.fivemanage.com/gSi9RWTx33KKJWyZvPRNH/default/Seragam/Senin-Rabu.jpg", imgFemale: "",
      desc: "Seragam patrol untuk hari Senin sampai Rabu.",
      male: [["Torso","948 Texture 5 atau 949 Texture 1"],["Shirt","423-434"],["Body Armor","233-234"],["Bags and Parachute","191"],["Hands","37 atau 38"],["Legs","781 Texture 1"],["Shoes","25"]],
      female: [["Top","Isi nama / ID"],["Pants","Isi nama / ID"],["Shoes","Isi nama / ID"],["Vest","Isi nama / ID"],["Badge","Isi nama / ID"]],
      rules: [] },
    { name: "Patrol Kamis–Jumat", division: "Patrol", ranks: "Berlaku Kamis–Jumat", color: "#2d6a4f", img: "", imgFemale: "",
      desc: "Seragam patrol untuk hari Kamis dan Jumat.",
      male: [["Top","Isi nama / ID"],["Pants","Isi nama / ID"],["Shoes","Isi nama / ID"],["Vest","Isi nama / ID"],["Badge","Isi nama / ID"]],
      female: [["Top","Isi nama / ID"],["Pants","Isi nama / ID"],["Shoes","Isi nama / ID"],["Vest","Isi nama / ID"],["Badge","Isi nama / ID"]],
      rules: [] },
    { name: "Patrol Trainee", division: "Patrol", ranks: "Untuk deputy trainee", color: "#6a7a3a", img: "", imgFemale: "",
      desc: "Seragam patrol untuk deputy yang masih berstatus trainee.",
      male: [["Top","Isi nama / ID"],["Pants","Isi nama / ID"],["Shoes","Isi nama / ID"],["Vest","Isi nama / ID"],["Badge","Isi nama / ID"]],
      female: [["Top","Isi nama / ID"],["Pants","Isi nama / ID"],["Shoes","Isi nama / ID"],["Vest","Isi nama / ID"],["Badge","Isi nama / ID"]],
      rules: [] },
    { name: "Formal (Seragam untuk 10-1)", division: "Formal", ranks: "Dikenakan saat 10-1", color: "#3b4a57", img: "", imgFemale: "",
      desc: "Seragam formal yang dikenakan saat 10-1 (Berkumpul / Meeting).",
      male: [["Jacket","Isi nama / ID"],["Shirt","Isi nama / ID"],["Pants","Isi nama / ID"],["Hat","Isi nama / ID"]],
      female: [["Jacket","Isi nama / ID"],["Shirt","Isi nama / ID"],["Pants","Isi nama / ID"],["Hat","Isi nama / ID"]],
      rules: [] }
  ]
};
