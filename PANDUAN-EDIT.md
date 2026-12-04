# Panduan Edit Situs LSSD (tanpa bantuan siapa pun)

Situs ini cuma file teks biasa. Tidak ada database, tidak perlu install apa-apa.
Semua isi yang bisa kamu ubah ada di folder `public/`:

| Mau ubah apa | Edit file |
|---|---|
| Nama situs, versi, favicon, footer, **profil & kontak pembuat**, **donasi**, **pengumuman / operasi aktif**, teks Beranda, FAQ, duty tips, tombol Original Handbook | `site.js` |
| Isi **Handbook** (semua halaman & tabel). **Kamus Ten Code ikut berubah otomatis** karena datanya diambil dari halaman Ten Codes, Response Codes, dan Radio Abbreviations di sini | `data.js` |
| Isi **Panduan Seragam** | `seragam-data.js` |
| Daftar **Barang Ilegal** (nama barang per kategori, ikon) | `barang-data.js` |
| Daftar **Tools** (tambah/hapus tool) | `tools-data.js` |
| Warna / tampilan | `styles.css` (baris paling atas) |
| Gambar & favicon, **foto seragam** (`assets/seragam/`), **ikon barang** (`assets/barang/`) | folder `assets/` |

File lain (`app.js`, `home.js`, `seragam.js`, `barang.js`, `tools.js`, `tencode.js`, `shared.js`, `guard.js`, `*.html`) adalah mesinnya. Tidak perlu disentuh.

## Cara edit lewat browser (paling mudah)
1. Buka repo di GitHub → folder `public` → klik file yang mau diubah.
2. Klik ikon pensil (Edit). Ubah teksnya.
3. Klik **Commit changes** (tombol hijau kanan atas).
4. Tunggu 1–2 menit (tab **Actions** jadi centang hijau), lalu buka situs dan tekan **Ctrl+F5**.

Mau lihat dulu sebelum online? Download folder `public`, klik dua kali `index.html`. Langsung jalan di browser.

## Aturan penting saat edit (biar tidak error)
- Teks selalu di dalam tanda kutip: `"seperti ini"`.
- Kalau teks berisi tanda kutip ganda, tulis `\"` atau pakai tanda kutip tunggal `'`.
- Antar item dipisah **koma**, kecuali item terakhir (koma terakhir boleh ada, boleh tidak).
- Jangan hapus tanda kurung `{ } [ ]`. Hapus/salin **satu blok utuh** dari `{` sampai `}`.
- Kalau situs jadi kosong atau muncul **banner merah** di bawah layar: banner itu menyebut nama file dan nomor baris. Periksa koma/kutip/kurung di sekitar baris itu.

## 1. Pengumuman & Operasi aktif (`site.js`, blok `news: [ ... ]`)
Setiap pengumuman adalah satu blok. Salin, lalu ganti isinya:
```js
// Operasi aktif: otomatis DISEMATKAN di paling atas, tampil dengan label "Disematkan · Operasi aktif"
{ type: "operasi", tag: "Operasi aktif", date: "20 November 2026", title: "Nama Operasi",
  text: "Penjelasan singkat.",
  cta: { label: "Buka Papan ↗", href: "https://alamat-tombol.com" } },   // cta boleh dihapus kalau tidak perlu tombol

// Pengumuman biasa (tidak disematkan)
{ type: "info", date: "05 Desember 2026", title: "Judul", text: "Isi pengumuman." },

// Pengumuman biasa yang ingin disematkan juga
{ type: "info", pinned: true, date: "05 Desember 2026", title: "Judul", text: "Isi." },
```
- **Menambah operasi baru:** salin blok `type: "operasi"`, ganti isinya. Semua operasi otomatis berada di atas pengumuman biasa.
- **Mengakhiri operasi:** hapus blok-nya, atau ubah `type: "operasi"` jadi `type: "info"` (otomatis turun dari atas).
- Untuk operasi, tanggal ditampilkan sebagai "Efektif <tanggal>".
- Urutan di dalam kelompok yang sama mengikuti urutan penulisan di file.
- Kosongkan semua isi `news: []` kalau tidak mau menampilkan bagian Pengumuman.

## 2. Profil pembuat & kontak (`site.js`, blok `author:`)
Ganti `name`, `rank`, `office`, `division`, `since`, `bio`. `badge` boleh kosong (`""`).
Tombol **Hubungi saya** diatur di `contact`: `discordName` (tombol salin username), `discordUrl`, `forumPmUrl`.
Kosongkan salah satu untuk menyembunyikan tombolnya. Kosongkan `name` untuk menyembunyikan seluruh kartu.

## 3. Donasi (`site.js`, blok `donate:`)
Ganti `href` (link Saweria), `title`, `text`. Daftar donatur opsional, isi manual:
`donors: [{ name: "Nama", amount: 50000 }, ...]` (urutkan dari terbesar; kosongkan `[]` untuk menyembunyikan).
Hapus seluruh blok `donate` kalau tidak mau ada bagian donasi (link di footer ikut hilang).

## 4. Versi, footer, favicon (`site.js`, bagian atas)
- `version: "1.0.0"` tampil di footer. Catat perubahan di `CHANGELOG.md`.
- `credit` = teks kredit di footer.
- `favicon` = `assets/favicon.png` (lencana LSSD). Ganti gambarnya dengan menimpa file itu, atau isi link `https://...`.
- `originalHandbook` = tombol sumber di bawah halaman Handbook.

## 5. Tambah halaman Handbook (`data.js`)
Salin satu blok section ini ke dalam daftar `sections: [ ... ]`, lalu ganti isinya:
```js
{
  id: "nama-halaman",        // huruf kecil, tanpa spasi, harus unik (dipakai untuk link #nama-halaman)
  icon: "★",
  title: "Judul Halaman",
  group: "Struktur",         // nama grup di sidebar; grup baru otomatis dibuat
  blocks: [
    { type: "intro", text: "Paragraf pembuka." }
  ]
},
```
### Jenis block yang bisa dipakai di `blocks: [ ... ]`
```js
{ type: "intro",   text: "Paragraf biasa." }
{ type: "note",    title: "Judul", text: "Kotak catatan." }
{ type: "example", title: "Contoh", text: "Kotak contoh." }
{ type: "callout", text: "Pesan penting, ditampilkan menonjol." }
{ type: "quote",   title: "Kalimat baku", text: "Isi kalimat." }
{ type: "bullets", items: ["Poin 1", "Poin 2"] }
{ type: "steps",   title: "Langkah", items: ["Langkah 1", "Langkah 2"] }
{ type: "table",   head: ["Kode", "Arti"], rows: [["10-4", "OK"], ["10-20", "Lokasi"]] }
{ type: "deflist", items: [{ term: "Code 1", desc: "Penjelasan." }, { term: "Code 3", desc: "Darurat.", color: "#ef4444" }] }
{ type: "ranks",   items: ["Sheriff", "Captain", "Deputy"] }
{ type: "legend",  title: "Warna", items: [{ color: "#22c55e", label: "Hijau", desc: "Aman" }] }
{ type: "tree",    items: [{ name: "Divisi A", children: ["Biro 1", "Biro 2"] }] }
{ type: "radio",   title: "Judul", format: "Format radio", example_en: "Contoh EN", example_id: "Contoh ID" }
{ type: "weapons", classes: [{ name: "Class 1", items: ["Item A", "Item B"] }] }          // tambah variant: "illegal" untuk warna merah
{ type: "penal",   title: "Judul", main: "Nama Pasal", charges: ["Dakwaan 1", "Dakwaan 2"] }
```
### Diagram alur (block `flow`)
Dipakai di halaman **Alur Court Verdict**. Dibaca dari atas ke bawah. Contoh (format sama seperti isi `data.js`):
```js
{ "type": "flow", "items": [
  { "kind": "start", "text": "Judul awal alur" },
  { "kind": "step",  "text": "Langkah biasa." },
  { "kind": "decision", "text": "Pertanyaan Ya/Tidak?",
    "yes": { "text": "Yang dilakukan kalau Ya.", "end": true },   // "end": true = alur berhenti di cabang ini
    "no":  { "text": "Yang dilakukan kalau Tidak." } },          // tanpa "end" = lanjut ke langkah berikutnya
  { "kind": "end",   "text": "Langkah terakhir." }
] }
```
Untuk hapus halaman: hapus satu blok `{ id: ... },` utuh. Urutan di file = urutan di sidebar.

## 6. Tambah / ubah seragam (`seragam-data.js`)
Salin satu blok di dalam `uniforms: [ ... ]`:
```js
{ name: "Nama Seragam", division: "Patrol", ranks: "Keterangan kecil (mis. hari berlaku)", color: "#1b4d34",
  img: "assets/seragam/nama-pria.jpg", imgFemale: "assets/seragam/nama-wanita.jpg",
  desc: "Deskripsi singkat.",
  male:   [["Top", "Nama / ID"], ["Pants", "Nama / ID"]],
  female: [["Top", "Nama / ID"], ["Pants", "Nama / ID"]],
  rules: ["Aturan pemakaian."] },
```
- Kategori sekarang: **Patrol** dan **Formal**. Kategori baru: tambahkan namanya juga di `divisions: [...]` di bagian atas file.
- Seragam Patrol dibagi per hari: **Senin–Rabu**, **Kamis–Jumat**, dan **Trainee**. Sabtu–Minggu bebas (diterangkan di `rules:` paling atas).
- Foto seragam: lihat bagian **Masukin foto seragam** di bawah.
- Komponen pakaian masih placeholder ("Isi nama / ID"): ganti dengan data pakaian server.

### Masukin foto seragam
1. Siapkan fotonya (jpg/png/webp). Biar situs tetap cepat, usahakan di bawah ~500 KB. Foto potret (badan penuh) paling pas.
2. Kasih nama huruf kecil tanpa spasi, misalnya `patrol-senin-pria.jpg` dan `patrol-senin-wanita.jpg`.
3. Taruh di folder `public/assets/seragam/`. Lewat GitHub: buka folder itu → **Add file → Upload files** → seret fotonya → **Commit changes**.
4. Di `seragam-data.js`, isi field foto di seragam yang bersangkutan:
   - `img: "assets/seragam/patrol-senin-pria.jpg"` → foto yang tampil saat tombol **Pria** dipilih.
   - `imgFemale: "assets/seragam/patrol-senin-wanita.jpg"` → foto saat **Wanita** dipilih. Kalau dikosongkan (`""`), foto `img` dipakai untuk keduanya.
- Boleh juga pakai link langsung ke gambar (`https://...` yang berakhiran .jpg/.png). Link Discord sering kedaluwarsa, jadi lebih aman taruh di folder di atas.
- Kalau `img` kosong, kartu menampilkan lencana seperti biasa.
- Foto bisa diklik pengunjung untuk dilihat ukuran penuh.
- Kalau nama file salah ketik, kartu menampilkan tulisan **"Foto tidak ditemukan"** beserta path-nya. Cek ejaan nama file (huruf besar/kecil harus sama persis).

## 7. Daftar Barang Ilegal (`barang-data.js`)
Halaman **Barang Ilegal** cuma info sekilas: nama barang yang jarang ditemukan tapi wajib disita, dikelompokkan per kategori, dengan kolom pencarian dan filter kategori.
Salin satu baris di dalam `items: [ ... ]` untuk menambah barang:
```js
{ name: "Nama Item", cat: "Alat Kejahatan", img: "" },
```
- `cat` harus sama persis dengan salah satu nama di `categories: [...]` (bagian atas file). Kategori sekarang: Alat Kejahatan, Keycard, Barang Curian, Peralatan Narkoba, Bahan Narkoba, Narkoba.
- **Kategori baru:** tambah `{ name: "Nama Kategori", color: "#hex" }` di `categories`. Urutan di `categories` = urutan tampil.
- Teks pembuka ada di `intro`. Mau tambah poin aturan di atas daftar? Isi `rules: ["Poin 1", "Poin 2"]`.
- **Ikon barang:** taruh file png/jpg (kotak, kecil) di `public/assets/barang/`, lalu isi `img: "assets/barang/hack-usb.png"`. Kalau `img` kosong atau filenya tidak ketemu, kartu menampilkan inisial nama barang.
- Hapus barang: hapus satu baris `{ name: ... },` utuh.

## 8. Tambah Tool (`tools-data.js`)
Salin satu blok di dalam `tools: [ ... ]`:
```js
{ name: "Nama Tool", by: "Pembuatnya", tag: "Eksternal", desc: "Penjelasan singkat.",
  href: "https://alamat-tool.com", label: "Buka Nama Tool" },
```
Link yang diawali `https://` otomatis dibuka di tab baru. Untuk halaman buatan sendiri, isi `href: "namafile.html"`.
Tinggi kartu otomatis disamakan dan tombolnya selalu rata di bawah, jadi panjang deskripsi bebas.

## 9. Ubah warna (`styles.css`, baris paling atas)
- `--side` = hijau tua (navbar, sidebar, hero)
- `--gold` = emas lencana
- Mode terang/gelap ada di `[data-theme=light]` dan `[data-theme=dark]`.

## 10. Deploy
Situs ini statis. Folder yang dipublikasikan adalah **`public`**, semua path aset bersifat relatif.
- **GitHub Pages:** otomatis lewat `.github/workflows/deploy.yml` setiap commit ke `main`. Settings → Pages → Source: GitHub Actions.
- **Cloudflare Pages:** Create project → connect repo. Build command: *(kosongkan)*. Build output directory: `public`.
- **Vercel:** import repo. Framework preset: Other. Output directory: `public` (sudah diatur di `vercel.json`). Build command kosongkan.
- **Domain sendiri:** tambahkan di pengaturan layanan yang dipakai, lalu atur DNS di registrar mengikuti panduan resmi layanan tersebut (aturannya bisa berubah, ikuti dokumentasinya).
