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
      male: [["Torso","948 Texture 5 atau 949 Texture 1"],["Shirt","423-434"],["Body Armor","233-234"],["Bags and Parachute","191"],["Legs","774 Texture 3"],["Shoes","25"],["Code","S0JsSQjZNC"]],
      female: [["Top","Isi nama / ID"],["Pants","Isi nama / ID"],["Shoes","Isi nama / ID"],["Vest","Isi nama / ID"],["Badge","Isi nama / ID"]],
      rules: [] },
    { name: "Patrol Kamis–Jumat", division: "Patrol", ranks: "Berlaku Kamis–Jumat", color: "#2d6a4f", img: "https://r2.fivemanage.com/gSi9RWTx33KKJWyZvPRNH/default/Seragam/Kamis-Jumat.jpg", imgFemale: "",
      desc: "Seragam patrol untuk hari Kamis dan Jumat.",
      male: [["Torso","948 Texture 10 atau 949 Texture 10"],["Shirt","423-434"],["Body Armor","233-234"],["Bags and Parachute","191"],["Legs","774 Texture 5"],["Shoes","25"],["Code","hrfFiFi37d"]],
      female: [["Top","Isi nama / ID"],["Pants","Isi nama / ID"],["Shoes","Isi nama / ID"],["Vest","Isi nama / ID"],["Badge","Isi nama / ID"]],
      rules: [] },
    { name: "Patrol Trainee", division: "Patrol", ranks: "Untuk deputy trainee", color: "#6a7a3a", img: "https://r2.fivemanage.com/gSi9RWTx33KKJWyZvPRNH/default/Seragam/Trainee.jpg", imgFemale: "",
      desc: "Seragam patrol untuk deputy yang masih berstatus trainee.",
      male: [["Torso","951"],["Shirt","424"],["Body Armor","279 Texture 9"],["Bags and Parachute","191"],["Legs","774 Texture 3"],["Shoes","356"],["Code","QfCBYpOB3f"]],
      female: [["Top","Isi nama / ID"],["Pants","Isi nama / ID"],["Shoes","Isi nama / ID"],["Vest","Isi nama / ID"],["Badge","Isi nama / ID"]],
      rules: [] },
    { name: "Formal (Seragam untuk 10-1)", division: "Formal", ranks: "Dikenakan saat 10-1", color: "#3b4a57", img: "https://r2.fivemanage.com/gSi9RWTx33KKJWyZvPRNH/default/Seragam/Formal.jpg", imgFemale: "",
      desc: "Seragam formal yang dikenakan saat 10-1 (Berkumpul / Meeting).",
      male: [["Torso","951 Texture 0"],["Shirt","423-434"],["Body Armor","0"],["Bags and Parachute","191"],["Legs","774 Texture 3"],["Shoes","25"],["Code","ktjFIBH9x5"]],
      female: [["Jacket","Isi nama / ID"],["Shirt","Isi nama / ID"],["Pants","Isi nama / ID"],["Hat","Isi nama / ID"]],
      rules: [] }
  ]
};
