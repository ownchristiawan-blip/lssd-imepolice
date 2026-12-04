// Konfigurasi situs & isi Beranda. Semua yang bisa kamu ubah ada di sini. Lihat PANDUAN-EDIT.md.
window.SITE = {
  name: "LSSD", domain: "lssd-imepolice.site", full: "Los Santos Sheriff's Department",
  version: "1.0.0",
  favicon: "assets/favicon.png",   // file lokal di public/assets/. Boleh juga link gambar (https://...)
  credit: "Dibuat oleh Siah Boy (Human Resource Bureau)",
  originalHandbook: {
    label: "Lihat Original Handbook", href: "https://sasp-motionliferp.com/viewtopic.php?t=16544",
    note: "Handbook ini dirangkum dari sumber aslinya. Jika ada perbedaan, rujuk versi asli."
  },
  // Profil pembuat (Beranda). badge boleh dikosongkan. Kosongkan name untuk menyembunyikan kartu.
  author: {
    name: "Siah Boy", rank: "Deputy Bonus 1", badge: "",
    office: "Roxwood Sheriff Office",
    division: "Personnel Services Officer · Human Resource Bureau",
    since: "Akademi 17 · bergabung 24 Oktober 2026",
    bio: "Siah Boy adalah Deputy Bonus 1 yang bertugas di Roxwood Sheriff Office. Lulusan Akademi 17 yang bergabung pada 24 Oktober 2026 ini kini menjabat Personnel Services Officer di Human Resource Bureau, di bawah Administrative Services Division.",
    contact: { discordName: "kriztiawan", discordUrl: "https://discord.com/users/308192260577820675", forumPmUrl: "https://sasp-motionliferp.com/ucp.php?i=pm&mode=compose&u=4344" },
    links: [{ label: "Administrative Services Division ↗", href: "https://sasp-motionliferp.com/viewforum.php?f=109" }]
  },
  // Donasi. donors boleh dikosongkan; isi manual: { name: "Nama", amount: 50000 }
  donate: {
    title: "Dukung situs ini",
    text: "Situs ini dikelola secara sukarela. Kalau terbantu, dukunganmu membantu biaya domain dan pengembangan berikutnya.",
    label: "Donasi via Saweria", href: "https://saweria.co/SiahBoy",
    donors: []
  },
  home: {
    headline: "Lindungi dan layani Los Santos County.",
    welcome: "Selamat datang di pusat informasi LSSD. Deputy baru maupun lama bisa menemukan handbook lapangan, panduan seragam, dan tools harian di satu tempat.",
    cta: [{ label: "Buka Handbook", href: "handbook.html", pri: true }, { label: "Panduan Seragam", href: "seragam.html" }],
    cardsTitle: "Mulai dari sini", cardsSub: "Tiga hal yang paling sering dibuka anggota.",
    cards: [
      { title: "Handbook Deputy", desc: "Chain of command, ten codes, prosedur penangkapan, senjata, hingga penal code.", href: "handbook.html" },
      { title: "Panduan Seragam", desc: "Seragam patrol dan formal lengkap dengan komponen pakaian dan aturan pemakaiannya.", href: "seragam.html" },
      { title: "Tools", desc: "Kamus ten code, generator narasi laporan, patrol report, dan BOLO Board.", href: "tools.html" }
    ],
    // Pengumuman. type: "operasi" = Operasi aktif, otomatis DISEMATKAN di paling atas. Boleh juga pinned: true untuk item biasa.
    newsTitle: "Pengumuman",
    news: [
      { type: "operasi", tag: "Operasi aktif", date: "20 November 2026", title: "Operasi Nguntal BOLO",
        text: "Papan plate kendaraan BOLO yang masih buron atau sudah diamankan. Cek sebelum patroli.",
        cta: { label: "Buka BOLO Board ↗", href: "https://bolo.xpp.wtf/" } },
      { type: "info", date: "00 Bulan 2026", title: "Contoh pengumuman", text: "Hapus atau ganti dengan info rekrutmen, update aturan, atau jadwal pelatihan." }
    ],
    pathTitle: "Deputy baru? Ikuti urutan ini", pathSub: "Jalur singkat supaya tidak kewalahan di minggu pertama.",
    path: [
      { t: "Kenali rantai komando", d: "Tahu siapa yang harus dihubungi lebih dulu sebelum bertanya ke atasan.", href: "handbook.html#chain-of-command" },
      { t: "Hafalkan ten codes", d: "Kode radio yang paling sering terpakai. Cari cepat lewat Kamus Ten Code.", href: "tencode.html" },
      { t: "Pelajari prosedur penangkapan", d: "Urutan tindakan dari penodongan sampai suspect dibawa ke station.", href: "handbook.html#prosedur-penangkapan" },
      { t: "Siapkan seragam", d: "Cek seragam sesuai hari tugas sebelum on duty.", href: "seragam.html" }
    ],
    quickTitle: "Referensi cepat",
    quick: [
      { label: "Kamus Ten Code", href: "tencode.html" }, { label: "Ten Codes", href: "handbook.html#ten-codes" }, { label: "Response Codes", href: "handbook.html#response-code" },
      { label: "Miranda Right", href: "handbook.html#bls-miranda" }, { label: "Penal Code Robbery", href: "handbook.html#penal-robbery" },
      { label: "Senjata Kepolisian", href: "handbook.html#senjata-legal" }
    ],
    tipsTitle: "Duty tips",
    tips: ["Selalu update posisi saat pengejaran.", "Bacakan Miranda Rights saat memborgol suspect.", "Dokumentasikan bukti sebelum meninggalkan lokasi."],
    faqTitle: "Pertanyaan umum",
    faq: [
      { q: "Bagaimana cara bergabung dengan LSSD?", a: "Isi dengan alur rekrutmen server kamu: syarat, tempat mendaftar, dan tahapan akademi." },
      { q: "Siapa yang harus saya tanya kalau bingung soal prosedur?", a: "Mulai dari satu tingkat di atas pangkatmu atau FTO, sesuai chain of command di handbook." },
      { q: "Handbook ini resmi?", a: "Isinya dirangkum dari Original Handbook (tombolnya ada di bawah halaman Handbook). Jika ada perbedaan, aturan terbaru dari server yang berlaku." }
    ],
    closing: { text: "Siap bertugas?", label: "Mulai baca handbook", href: "handbook.html" }
  }
};
