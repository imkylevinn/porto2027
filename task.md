# Task Pembuatan Website Portofolio

Checklist implementasi berdasarkan [`requirement.md`](./requirement.md) dan [`design.md`](./design.md). Selesaikan keputusan TBD sebelum mengerjakan fitur yang bergantung padanya; jangan mengisi konten atau aset dengan asumsi.

## 1. Konfirmasi keputusan dan siapkan bahan

- [ ] Tentukan toolchain React + TypeScript, styling, package manager, dan struktur proyek.
- [ ] Sepakati palet dan aturan tema terang, termasuk kontras warna.
- [ ] Tentukan apakah pilihan tema perlu disimpan setelah halaman ditutup.
- [ ] Tentukan bahasa awal halaman.
- [ ] Konfirmasi tampilan nama hero dan penggunaan simbol `©`.
- [ ] Tentukan urutan bagian halaman.
- [ ] Siapkan foto potret dan teks alternatif, atau putuskan tampilan sementara jika foto belum tersedia.
- [ ] Siapkan konten Tentang Saya, daftar keahlian, dan informasi pendidikan dalam Bahasa Indonesia dan Inggris.
- [ ] Siapkan data dua proyek: gambar, judul, deskripsi/informasi, URL repo opsional, dan URL website opsional.
- [ ] Tentukan perilaku tautan proyek jika URL tersedia: tab yang sama atau tab baru; tentukan tampilan jika URL tidak tersedia.
- [ ] Tentukan metode dan detail kontak yang boleh dipublikasikan.
- [ ] Siapkan berkas CV final dan tentukan format/lokasinya.
- [ ] Tentukan cara menangani komponen yang dirujuk `design.md`, karena file sticker sheet belum tersedia.
- [ ] Tentukan hosting dan domain.

## 2. Inisialisasi proyek

- [ ] Buat kerangka aplikasi React + TypeScript menggunakan pilihan toolchain yang sudah disepakati.
- [ ] Siapkan perintah pengembangan, build, dan pemeriksaan kode sesuai toolchain yang dipilih.
- [ ] Pastikan proyek dapat dijalankan dan dibuild sebelum implementasi halaman dimulai.

## 3. Fondasi desain

- [ ] Implementasikan token tema gelap dari `design.md` (warna, tipografi, spasi, radius, dan breakpoint).
- [ ] Atur Poppins beserta fallback `system-ui, sans-serif`.
- [ ] Implementasikan grid 12 kolom, gutter 24px, dan lebar maksimum 1280px.
- [ ] Implementasikan bingkai hero, radius, dan margin sesuai ukuran layar.
- [ ] Setelah palet tema terang disepakati, implementasikan token tema terang tanpa warna yang belum disetujui.
- [ ] Pastikan teks memiliki rasio kontras minimal 4.5:1 pada tema yang tersedia.

## 4. Bangun struktur halaman

- [ ] Buat navigasi ke bagian-bagian halaman yang disepakati.
- [ ] Buat hero dengan nama dan jabatan yang telah diberikan.
- [ ] Terapkan treatment nama dan simbol `©` setelah formatnya dikonfirmasi.
- [ ] Buat bagian Tentang Saya.
- [ ] Buat bagian Keahlian dalam bentuk card.
- [ ] Buat bagian Proyek/Portofolio untuk dua proyek, tanpa filter.
- [ ] Buat bagian Pendidikan.
- [ ] Buat bagian Kontak hanya dengan informasi yang telah disetujui untuk dipublikasikan.
- [ ] Buat bagian CV/Resume dengan aksi unduh yang mengarah ke berkas final.
- [ ] Gunakan konten Bahasa Indonesia dan Inggris untuk seluruh bagian.
- [ ] Tambahkan foto/aset yang telah disediakan beserta alt text yang sesuai.

## 5. Implementasikan interaksi

- [ ] Tambahkan tombol bahasa di navbar untuk mengganti Bahasa Indonesia dan Inggris.
- [ ] Tambahkan toggle tema dengan tema gelap sebagai tema awal.
- [ ] Tambahkan menu navigasi yang sesuai untuk tampilan tablet dan mobile.
- [ ] Hubungkan tautan website proyek dan repo sesuai data serta perilaku yang telah dikonfirmasi.
- [ ] Hubungkan tombol unduh CV ke berkas final.
- [ ] Tambahkan animasi hero 700ms dan transisi hover 200ms sesuai `design.md`.
- [ ] Pastikan animasi mematuhi `prefers-reduced-motion`.

## 6. Validasi responsif dan aksesibilitas

- [ ] Periksa tampilan desktop pada breakpoint ≥1024px.
- [ ] Periksa tampilan tablet pada breakpoint 768–1023px.
- [ ] Periksa tampilan mobile pada breakpoint <768px.
- [ ] Pastikan fokus keyboard terlihat dengan outline 2px dan offset 3px.
- [ ] Pastikan seluruh navigasi dan kontrol dapat digunakan dengan keyboard serta memiliki nama aksesibel.
- [ ] Pastikan target sentuh minimal 44×44px.
- [ ] Pastikan foto tidak tertutup teks dan seluruh gambar memiliki alt text.
- [ ] Uji kontras teks minimal 4.5:1 untuk setiap tema.

## 7. Pemeriksaan akhir dan rilis

- [ ] Jalankan pemeriksaan tipe, lint, test, dan build yang tersedia di proyek.
- [ ] Perbaiki kegagalan yang terkait implementasi website.
- [ ] Pastikan tidak ada konten, detail kontak, URL, atau aset yang dikarang.
- [ ] Uji seluruh tautan dan aksi unduh menggunakan data final.
- [ ] Deploy ke hosting dan domain yang telah disepakati.
