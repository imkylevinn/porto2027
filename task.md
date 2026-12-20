# Task Pembuatan Website Portofolio

Checklist implementasi berdasarkan [`requirement.md`](./requirement.md) dan [`design.md`](./design.md). Selesaikan keputusan TBD sebelum mengerjakan fitur yang bergantung padanya; jangan mengisi konten atau aset dengan asumsi.

## 1. Konfirmasi keputusan dan siapkan bahan

- [x] Tentukan toolchain React + TypeScript, styling, package manager, dan struktur proyek (Vite, Tailwind CSS, npm; komponen dan aset dipisah).
- [ ] Sepakati nilai palet dan aturan tema terang, termasuk kontras warna (arah inversi monokrom dipilih; token spesifik TBD).
- [x] Tentukan apakah pilihan tema perlu disimpan setelah halaman ditutup (tidak; selalu mulai dari tema gelap).
- [x] Tentukan bahasa awal halaman (Bahasa Indonesia).
- [x] Konfirmasi tampilan nama hero dan penggunaan simbol `©` (Kelvin Ananda Mirden©).
- [x] Tentukan urutan bagian halaman (Hero → Keahlian → Pengalaman → Proyek → Pendidikan → Kontak); ringkasan profil dan tombol CV ada di Hero.
- [x] Putuskan perlakuan foto hero sementara (gunakan placeholder netral); foto dan alt text akan disiapkan setelah aset tersedia.
- [ ] Siapkan daftar keahlian (saat ini TBD) dan lengkapi tahun serta status pendidikan yang belum diberikan.
- [ ] Siapkan data dua proyek: gambar, judul, deskripsi/informasi, URL repo opsional, dan URL website opsional (belum diberikan; TBD).
- [x] Tentukan perilaku tautan proyek (tab baru; tanpa URL website, card tetap tampil tanpa tautan).
- [x] Tentukan kanal kontak yang ditampilkan (form kontak, LinkedIn, GitHub, dan Instagram; alamat email penerima tidak dipublikasikan).
- [ ] Siapkan berkas CV final dan tentukan format/lokasinya (akan diberikan nanti; tombol unduh di Hero saat ini nonaktif).
- [x] Tentukan cara menangani komponen yang dirujuk `design.md` (buat komponen React langsung berdasarkan design.md).
- [ ] Tentukan hosting dan domain (masih TBD; putuskan sebelum deployment).

## 2. Inisialisasi proyek

- [x] Buat kerangka aplikasi React + TypeScript menggunakan pilihan toolchain yang sudah disepakati (Vite di `website/`).
- [x] Siapkan perintah pengembangan, build, dan pemeriksaan kode sesuai toolchain yang dipilih (`dev`, `build`, dan `lint`).
- [x] Pastikan proyek dapat dijalankan dan dibuild sebelum implementasi halaman dimulai (build dan lint berhasil; server dev merespons HTTP 200).

## 3. Fondasi desain

- [x] Implementasikan token tema gelap dari `design.md` (warna, tipografi, spasi, dan radius; breakpoint diterapkan pada struktur responsif).
- [x] Atur Poppins dari Google Fonts beserta fallback `system-ui, sans-serif`.
- [x] Implementasikan grid 12 kolom, gutter 24px, dan lebar maksimum 1280px.
- [x] Implementasikan bingkai hero, radius, dan margin sesuai ukuran layar.
- [ ] Setelah palet tema terang disepakati, implementasikan token tema terang tanpa warna yang belum disetujui (tertunda; token palet belum disepakati).
- [x] Pastikan teks memiliki rasio kontras minimal 4.5:1 pada tema gelap (pasangan token teks/latar yang ditentukan lolos).

## 4. Bangun struktur halaman

- [x] Buat navigasi responsif ke bagian-bagian halaman yang disepakati.
- [x] Buat hero dengan nama, jabatan, ringkasan profil, tombol CV, dan ikon media sosial.
- [x] Terapkan treatment nama **Kelvin Ananda Mirden©**.
- [x] Pindahkan ringkasan profil ke Hero dan hapus section Tentang Saya kosong.
- [ ] Buat bagian Keahlian dalam bentuk card (menunggu daftar keahlian; saat ini TBD).
- [x] Buat section Pengalaman; konten/detail belum diberikan dan tetap TBD.
- [ ] Buat bagian Proyek/Portofolio untuk dua proyek, tanpa filter (menunggu data kedua proyek; saat ini TBD).
- [x] Buat section Pendidikan dengan dua institusi dan program studi yang diberikan (tahun dan status pendidikan masih TBD).
- [x] Buat form UI Kontak dengan nama, email balasan, subjek, pesan, serta tautan sosial; pengiriman menunggu tujuan yang disetujui.
- [x] Tempatkan tombol unduh CV di Hero; aktifkan setelah berkas final tersedia.
- [ ] Gunakan konten Bahasa Indonesia dan Inggris untuk seluruh bagian.
- [ ] Tambahkan foto/aset yang telah disediakan beserta alt text yang sesuai.

## 5. Implementasikan interaksi

- [x] Tambahkan tombol bahasa di navbar untuk mengganti Bahasa Indonesia dan Inggris.
- [ ] Tambahkan toggle tema dengan tema gelap sebagai tema awal (tertunda; token tema terang belum disepakati).
- [x] Terapkan efek invert hover/fokus pada semua tombol dan tautan sosial yang ditata sebagai tombol.
- [x] Tambahkan menu navigasi yang sesuai untuk tampilan tablet dan mobile.
- [ ] Hubungkan tautan website proyek dan repo sesuai data serta perilaku yang telah dikonfirmasi.
- [ ] Hubungkan tombol unduh CV di Hero ke berkas final.
- [ ] Tentukan dan implementasikan tujuan pengiriman form kontak; tombol kirim tetap nonaktif hingga tujuan disepakati.
- [x] Terapkan reveal GSAP berulang pada judul dan semua konten/item section, termasuk CTA Hero, field kontak, item pendidikan, serta footer.
- [x] Beri jarak yang cukup antara tautan sosial dan footer Kontak.
- [ ] Tambahkan transisi hover ringan ke kartu proyek setelah card proyek tersedia.
- [x] Pastikan animasi yang sudah diterapkan mematuhi `prefers-reduced-motion`.

## 6. Validasi responsif dan aksesibilitas

- [x] Periksa tampilan desktop pada breakpoint ≥1024px.
- [x] Periksa tampilan tablet pada breakpoint 768–1023px.
- [x] Periksa tampilan mobile pada breakpoint <768px.
- [x] Pastikan fokus keyboard terlihat dengan outline 2px dan offset 3px.
- [x] Pastikan seluruh navigasi dan kontrol yang sudah dibuat dapat digunakan dengan keyboard serta memiliki nama aksesibel.
- [x] Pastikan target sentuh minimal 44×44px untuk kontrol yang sudah dibuat.
- [ ] Pastikan foto tidak tertutup teks dan seluruh gambar memiliki alt text (menunggu foto/gambar proyek; placeholder hero saat ini berlabel aksesibel).
- [ ] Uji kontras teks minimal 4.5:1 untuk setiap tema (tema gelap lolos; tema terang menunggu palet).

## 7. Pemeriksaan akhir dan rilis

- [x] Jalankan pemeriksaan tipe, lint, test, dan build yang tersedia (build/lint berhasil; test script belum tersedia).
- [x] Perbaiki kegagalan yang terkait implementasi website; build dan lint saat ini berhasil.
- [x] Pastikan tidak ada konten, detail kontak, URL, atau aset yang dikarang.
- [ ] Uji seluruh tautan dan aksi unduh menggunakan data final.
- [ ] Deploy ke hosting dan domain yang telah disepakati.
