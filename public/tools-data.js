// Daftar Tools. Tambah tool baru = salin satu blok { ... } di dalam tools: [ ].
// href boleh link luar (https://...) atau halaman sendiri (mis. "tencode.html"). Link luar otomatis dibuka di tab baru.
window.TOOLS = {
  title: "Tools",
  intro: "Alat bantu untuk tugas harian dan dokumentasi. Beberapa tool dibuat pihak lain dan terbuka di situs mereka.",
  tools: [
    {
      name: "Kamus Ten Code",
      by: "",
      tag: "Internal",
      desc: "Cari ten code, response code, atau singkatan radio dengan cepat. Ketik kode (10-4) atau artinya (backup). Datanya diambil dari handbook.",
      href: "tencode.html",
      label: "Buka Kamus"
    },
    {
      name: "iMe MDT",
      by: "iMe Roleplay",
      tag: "MDT · Eksternal",
      desc: "Mobile Data Terminal iMe Police versi website. Akses MDT langsung lewat browser.",
      href: "https://mdt.imeroleplay.com/",
      label: "Buka iMe MDT"
    },
    {
      name: "Narrative Generator",
      by: "xppaicyber",
      tag: "AI · Eksternal",
      desc: "Pembantu penulisan laporan MDT untuk GTA RP. Dari narasi singkat, menghasilkan Reasonable Suspicion, Probable Cause, dan Narrative dengan format 5W+1H, dalam Bahasa Indonesia atau Inggris.",
      href: "https://mdt.xpp.wtf/",
      label: "Buka Narrative Generator"
    },
    {
      name: "Patrol Report",
      by: "Forum",
      tag: "Forum · Eksternal",
      desc: "Tempat memposting laporan patroli di forum.",
      href: "https://sasp-motionliferp.com/viewforum.php?f=97",
      label: "Buka forum Patrol Report"
    },
    {
      name: "Nguntal BOLO Board",
      by: "xppaicyber",
      tag: "Live · Eksternal",
      desc: "Papan BOLO kendaraan untuk operasi Nguntal BOLO: daftar plate yang masih buron atau sudah diamankan, tautan ke laporan MDT, klasemen deputy, dan salin banyak plate sekaligus. Mengubah status butuh password deputy.",
      href: "https://bolo.xpp.wtf/",
      label: "Buka BOLO Board"
    }
  ]
};
