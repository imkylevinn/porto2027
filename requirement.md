# Requirement Website Portofolio

Dokumen ini menjadi panduan pembuatan website portofolio Kelvin Ananda Mirden. Requirement visual bersumber dari [`design.md`](./design.md); keputusan yang belum diberikan ditandai **TBD** dan tidak boleh diasumsikan saat implementasi.

## 1. Tujuan

Membangun website portofolio personal yang menampilkan profil, keahlian, pendidikan, dua proyek, dan informasi kontak. Website harus mengikuti arah visual editorial monokrom di `design.md`, menyediakan konten dalam Bahasa Indonesia dan Inggris, serta mendukung tema gelap dan terang.

## 2. Keputusan yang sudah ditetapkan

| Area | Requirement |
|---|---|
| Teknologi | React dengan TypeScript |
| Konten | Statis; tidak memerlukan CMS atau panel admin |
| Bahasa | Bahasa Indonesia dan Inggris; pengguna mengganti bahasa melalui tombol di navbar |
| Tema | Tersedia tema gelap dan terang; tema awal adalah gelap seperti `design.md` |
| Profil hero | Nama: **Kelvin Ananda Mirden** |
| Jabatan hero | **Undergraduate on Internet Engineering Technology** |
| Bagian website | Tentang Saya, Keahlian, Proyek/Portofolio, Pendidikan, Kontak, dan CV/Resume |
| Keahlian | Disajikan dalam bentuk card |
| Proyek awal | Dua proyek |
| Informasi proyek | Gambar, judul, informasi/ringkasan, serta tautan repo dan/atau website proyek yang opsional |
| Aksi proyek | Tautan proyek mengarah langsung ke website proyek jika tersedia |
| Filter proyek | Tidak diperlukan untuk versi awal |
| Fitur | Navigasi antarbagian, unduh CV, detail/tautan proyek, animasi/transisi, toggle tema, dan tombol bahasa |

## 3. Struktur dan konten

Website mencakup bagian-bagian berikut. Urutan final antarbagian **TBD**.

1. **Hero** — menampilkan nama dan jabatan. `design.md` mengarahkan nama depan diikuti simbol `©`; bentuk akhir untuk nama lengkap masih perlu dipastikan.
2. **Tentang Saya** — isi dan panjang konten **TBD**.
3. **Keahlian** — ditampilkan sebagai card; daftar keahlian dan pengelompokan **TBD**.
4. **Proyek/Portofolio** — menampilkan dua proyek. Setiap proyek dapat memuat gambar, judul, informasi/ringkasan, dan tautan repo atau website proyek. Tautan bersifat opsional.
5. **Pendidikan** — informasi pendidikan **TBD**.
6. **Kontak** — metode dan detail kontak **TBD**.
7. **CV/Resume** — sediakan aksi unduh CV. Berkas CV **TBD**.

### Foto dan aset

Foto potret, gambar proyek, CV, dan aset lain belum disediakan. Jangan menggunakan foto atau aset stok tanpa persetujuan. Ketersediaan foto hero dan perlakuan sementara jika foto belum ada **TBD**. Semua foto yang digunakan wajib memiliki teks alternatif yang sesuai.

## 4. Perilaku website

- Navigasi mengarah ke bagian-bagian yang tersedia.
- Tombol bahasa di navbar mengganti konten antara Bahasa Indonesia dan Inggris. Terjemahan untuk seluruh konten harus tersedia; bahasa awal **TBD**.
- Toggle tema berpindah antara tema gelap dan terang. Tema gelap menjadi tema awal. Palet dan spesifikasi tema terang belum ditetapkan di `design.md` dan perlu diputuskan sebelum implementasi visual tema terang.
- Tidak ada filter proyek pada versi awal.
- Tautan website proyek membuka tujuan eksternal secara langsung jika URL tersedia. Keputusan tentang tab yang sama atau tab baru, serta perilaku ketika URL website tidak tersedia, **TBD**.
- Tombol unduh CV memerlukan berkas CV final; lokasi dan format berkas **TBD**.
- Detail kontak tidak boleh direkayasa atau dipublikasikan sebelum diberikan.

## 5. Arah visual

Tampilan dasar mengikuti `design.md`:

- Gaya editorial, tenang, percaya diri, dan sinematik.
- Palet gelap monokrom tanpa warna aksen; hierarki dibangun dari ukuran, bobot, dan kontras.
- Beri ruang kosong yang lega dan satu fokus utama per layar.
- Bingkai hero membulat; hindari bayangan.
- Gunakan Poppins dengan fallback `system-ui, sans-serif`.
- Foto hero menyatu dengan latar gelap dan tidak boleh tertutup teks.
- Bahasa editorial ringkas, lugas, dan menghindari klise pemasaran.

### Token warna tema gelap

| Token | Nilai | Penggunaan |
|---|---|---|
| `ink` | `#0F0F0F` | Latar utama |
| `surface` | `#181818` | Kartu dan area terangkat |
| `line` | `#2A2A2A` | Garis pemisah |
| `paper` | `#FFFFFF` | Teks/judul utama, tombol utama, dan latar bagian kontak |
| `mist` | `#BDBDBD` | Subjudul dan teks isi |
| `ash` | `#8A8A8A` | Metadata singkat; jangan digunakan untuk paragraf panjang |
| `paper-hover` | `#E5E5E5` | Keadaan hover tombol terang |

Pastikan kontras teks minimal 4.5:1. Tema terang belum memiliki token warna yang disepakati; jangan menetapkan paletnya sendiri.

### Tipografi

Gunakan Poppins untuk seluruh teks. Skala yang ditentukan dalam `design.md`:

| Gaya | Ukuran | Weight | Line height | Letter spacing |
|---|---:|---:|---:|---:|
| `display-lg` | 112px | 500 | 0.95 | -0.03em |
| `display-lg-mobile` | 32px | 500 | 1.05 | -0.02em |
| `headline-lg` | 56px | 500 | 1.1 | -0.02em |
| `headline-lg-mobile` | 32px | 500 | 1.15 | -0.02em |
| `headline-md` | 24px | 500 | 1.3 | -0.01em |
| `title-lg` | 24px | 300 | 1.4 | 0 |
| `body-lg` | 16px | 300 | 1.7 | 0 |
| `label-md` | 14px | 400 | 1 | 0 |
| `label-sm` | 12px | 400 | 1.3 | 0.02em |

### Layout dan bentuk

- Grid 12 kolom, gutter 24px, lebar maksimum 1280px.
- Desktop: margin luar bingkai hero 40–64px dan border bingkai putih 16px.
- Layar di bawah 768px: margin luar 12px dan border bingkai 8px.
- Radius: bingkai hero 20px; panel/kartu 8px; tombol berbentuk pil 999px.
- Spasi: 4, 8, 16, 24, 40, 64, 96, dan 128px.

### Responsif

- **≥1024px:** layout penuh, navigasi di tengah, foto hero sekitar 40% lebar dan menempel di kanan bawah.
- **768–1023px:** navigasi menjadi menu; foto hero sekitar 50% lebar.
- **<768px:** foto di atas dan teks di bawah; gunakan bingkai putih 8px serta margin luar 12px.
- Semua bagian dan kontrol harus tetap dapat digunakan pada layar kecil.

### Motion dan aksesibilitas

- Animasi hero: nama naik 24px sambil muncul selama 700ms, dengan timing `cubic-bezier(0.2, 0, 0, 1)`; foto muncul setelahnya.
- Hover tombol dan kartu proyek: transisi 200ms dengan `ease-out`. Foto proyek berubah dari hitam-putih ke berwarna saat hover.
- Hormati `prefers-reduced-motion`.
- Fokus keyboard harus terlihat dengan outline 2px dan offset 3px.
- Area sentuh minimal 44×44px.
- Semua foto memiliki alt text; semua kontrol harus dapat diakses melalui keyboard dan memiliki nama yang jelas.
- Pastikan kontras teks minimal 4.5:1 pada tema yang diterapkan.

## 6. Batasan implementasi yang diketahui

- Implementasi harus menggunakan React dan TypeScript, tetapi toolchain/build tool, cara styling, package manager, dan struktur proyek **TBD**.
- Konten statis; kebutuhan backend, database, dan CMS belum ada.
- Hosting, domain, serta proses deployment **TBD**.
- `design.md` merujuk ke sticker sheet `components/button.html`, `components/card.html`, `components/list.html`, dan `components/typography.html`. File-file tersebut belum tersedia di workspace saat requirement ini dibuat. Jangan menganggapnya tersedia; tentukan apakah akan disediakan atau tidak sebelum menggunakannya sebagai sumber implementasi.

## 7. Kriteria penerimaan

- Website dibangun menggunakan React dan TypeScript, dan menampilkan bagian-bagian yang telah disepakati.
- Dua proyek ditampilkan tanpa filter; setiap proyek mendukung gambar, judul, informasi, serta tautan opsional sesuai data yang tersedia.
- Pengguna dapat mengganti bahasa melalui tombol navbar dan mengganti tema melalui toggle.
- Tema awal adalah gelap; spesifikasi tema terang disepakati sebelum tampilannya diimplementasikan.
- Layout mengikuti breakpoint, grid, tipografi, bentuk, dan token tema gelap yang ditetapkan di atas.
- Navigasi, toggle, tautan, dan tombol unduh dapat digunakan dengan keyboard; fokus terlihat dan target sentuh minimal 44×44px.
- Animasi menghormati `prefers-reduced-motion`; kontras teks memenuhi minimal 4.5:1.
- Tidak ada data profil, kontak, aset, atau detail proyek yang dibuat-buat.

## 8. Keputusan yang masih perlu dikonfirmasi

| Keputusan | Status |
|---|---|
| Palet, kontras, dan detail visual tema terang | TBD |
| Apakah pilihan tema disimpan saat pengguna kembali | TBD |
| Bahasa awal saat halaman dibuka | TBD |
| Urutan bagian halaman | TBD |
| Bentuk persis nama hero dan penggunaan simbol `©` | TBD |
| Foto potret, alt text, dan perlakuan sementara sebelum foto tersedia | TBD |
| Konten Tentang Saya, daftar keahlian, dan informasi pendidikan | TBD |
| Data dan gambar untuk dua proyek; perilaku jika URL website proyek tidak tersedia | TBD |
| Tab yang sama atau tab baru untuk tautan proyek | TBD |
| Metode/detail kontak | TBD |
| Berkas, format, dan lokasi CV | TBD |
| Toolchain React/TypeScript, styling, package manager, dan struktur proyek | TBD |
| Hosting dan domain | TBD |
| Ketersediaan atau pengganti file komponen yang dirujuk `design.md` | TBD |
