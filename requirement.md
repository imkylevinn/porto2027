# Requirement Website Portofolio

Dokumen ini menjadi panduan pembuatan website portofolio Kelvin Ananda Mirden. Requirement visual bersumber dari [`design.md`](./design.md); keputusan yang belum diberikan ditandai **TBD** dan tidak boleh diasumsikan saat implementasi.

## 1. Tujuan

Membangun website portofolio personal yang menampilkan profil, keahlian, pengalaman, pendidikan, dua proyek, dan informasi kontak. Website harus mengikuti arah visual editorial monokrom di `design.md`, menyediakan konten dalam Bahasa Indonesia dan Inggris, serta mendukung tema gelap dan terang.

## 2. Keputusan yang sudah ditetapkan

| Area | Requirement |
|---|---|
| Teknologi | React dengan TypeScript, Vite, Tailwind CSS, npm, dan GSAP untuk animasi |
| Font | Helvetica Neue untuk heading; Inter untuk teks isi; IBM Plex Mono untuk label, navigasi, dan tombol |
| Lokasi aplikasi | Folder `website/` di root workspace |
| Struktur source | Komponen di `website/src/components/`, aset di `website/src/assets/`, dan terjemahan di `website/src/i18n.ts` |
| Konten | Statis; tidak memerlukan CMS atau panel admin |
| Bahasa | Bahasa Indonesia dan Inggris; tombol navbar mengganti bahasa. Bahasa awal selalu Bahasa Indonesia dan pilihan bahasa tidak disimpan. |
| Tema | Tersedia tema gelap dan terang; tema awal selalu gelap seperti `design.md` dan pilihan pengguna tidak disimpan. Tema terang mengikuti arah inversi monokrom; nilai token warna spesifik masih TBD. |
| Profil hero | Nama: **Kelvin Ananda Mirden** |
| Jabatan hero | Indonesia: **Mahasiswa Teknologi Rekayasa Internet**; English: **Undergraduate on Internet Engineering Technology** |
| Urutan bagian | Hero, Keahlian, Pengalaman, Proyek, Pendidikan, Kontak; ringkasan profil berada di Hero |
| Aksi CV | Tombol unduh CV berada di Hero; berkas final belum diberikan |
| Keahlian | Disajikan dalam bentuk card |
| Proyek awal | Dua proyek |
| Informasi proyek | Gambar, judul, informasi/ringkasan, serta tautan repo dan/atau website proyek yang opsional |
| Aksi proyek | Tautan proyek mengarah langsung ke website proyek jika tersedia |
| Filter proyek | Tidak diperlukan untuk versi awal |
| Fitur | Slider vertikal per bagian, navigasi antarbagian, form kontak, unduh CV di Hero, detail/tautan proyek, animasi/transisi, toggle tema, dan tombol bahasa |

## 3. Struktur dan konten

Website mencakup bagian-bagian berikut dalam urutan yang telah ditetapkan.

1. **Hero** — menampilkan nama **Kelvin Ananda Mirden©**, jabatan, dan ringkasan profil dalam bahasa yang dipilih. Ringkasan memuat studi Teknologi Rekayasa Internet di Politeknik Elektronika Negeri Surabaya dan minat pada pengembangan web, rekayasa jaringan, serta keamanan siber. Sediakan tombol ikon LinkedIn, GitHub, dan Instagram, diikuti tombol unduh CV. Simbol © mengikuti nama dengan ukuran yang sama seperti yang diarahkan `design.md`. Tombol unduh nonaktif sampai berkas CV final tersedia.
2. **Keahlian** — ditampilkan sebagai card; daftar keahlian dan pengelompokan **TBD**.
3. **Pengalaman** — section berada setelah Keahlian dan sebelum Proyek. Rincian pengalaman **belum diberikan (TBD)**.
4. **Proyek** — menampilkan dua proyek. Setiap proyek dapat memuat gambar, judul, informasi/ringkasan, dan tautan repo atau website. Tautan bersifat opsional.
5. **Pendidikan** — sudah diisi dengan data berikut:
   - SMKN 1 Kota Kediri — Jurusan Teknik Jaringan Komputer dan Telekomunikasi.
   - Politeknik Elektronika Negeri Surabaya — Program Studi Teknologi Rekayasa Internet.
   Tahun pendidikan dan status (sedang berlangsung/lulus) belum diberikan dan tidak boleh diasumsikan.
6. **Kontak** — sediakan form dengan nama, email untuk balasan, subjek, dan pesan. Pada layar lebar, field nama dan email ditata berdampingan; pada layar kecil, susun semua field secara vertikal. Di bawah form, tampilkan teks pengantar “Terhubung juga melalui” diikuti tautan LinkedIn (`https://www.linkedin.com/in/kelvin-ananda-mirden-454320307/`), GitHub (`https://github.com/imkylevinn/`), dan Instagram (`https://www.instagram.com/kwlpinn._/`) dengan ikon masing-masing. Jangan tampilkan alamat email penerima secara publik. Tujuan pengiriman form belum ditentukan; tombol kirim tetap nonaktif sampai mekanisme pengiriman disepakati. Letakkan footer dengan copyright dan tautan kembali ke hero di bagian bawah section ini.

### Foto dan aset

Foto potret, gambar proyek, CV, dan aset lain belum disediakan. Jangan menggunakan foto atau aset stok tanpa persetujuan. Gunakan placeholder netral untuk area foto hero sementara menunggu foto dari pemilik. Alt text ditentukan setelah foto tersedia; semua foto yang digunakan wajib memiliki teks alternatif yang sesuai.

## 4. Perilaku website

- Navigasi mengarah ke bagian-bagian yang tersedia.
- Halaman bergerak vertikal dengan satu bagian per slide dan snap ke awal bagian setelah scroll; navbar tetap tersedia di bagian atas.
- Bagian yang kontennya lebih tinggi dari viewport tetap dapat digulir sampai selesai.
- Footer berada di bagian bawah section Kontak.
- Tombol bahasa di navbar mengganti konten antara Bahasa Indonesia dan Inggris. Terjemahan untuk seluruh konten harus tersedia; bahasa awal selalu Bahasa Indonesia dan pilihan bahasa tidak disimpan.
- Terjemahan Inggris dapat disiapkan setelah konten Bahasa Indonesia disetujui.
- Toggle tema berpindah antara tema gelap dan terang. Tema gelap selalu menjadi tema awal dan pilihan tema tidak disimpan. Arah tema terang adalah inversi monokrom; nilai palet spesifik perlu diputuskan sebelum implementasi visualnya.
- Tidak ada filter proyek pada versi awal.
- Tautan website proyek membuka tujuan eksternal di tab baru jika URL tersedia. Jika URL website tidak tersedia, card proyek tetap ditampilkan tanpa tautan.
- Tombol unduh CV berada di Hero dan memerlukan berkas CV final; sampai berkas tersedia, tombol ditampilkan nonaktif dengan keterangan yang jelas. Lokasi dan format berkas **TBD**.
- Form kontak menampilkan field nama, email balasan, subjek, dan pesan. Pengiriman belum diaktifkan; jangan berpura-pura pesan berhasil dikirim atau mengirimkannya ke tujuan yang belum disetujui.
- Detail kontak tidak boleh direkayasa atau dipublikasikan sebelum diberikan.
- Tombol ikon media sosial yang sama ditampilkan di Hero dan Kontak.

## 5. Arah visual

Tampilan dasar mengikuti `design.md`:

- Gaya editorial, tenang, percaya diri, dan sinematik.
- Palet monokrom tanpa warna aksen; latar bagian berganti gelap/terang secara konsisten mulai dari hero gelap.
- Beri ruang kosong yang lega dan satu fokus utama per layar.
- Panel hero membulat tanpa border putih; hindari bayangan.
- Gunakan Helvetica Neue untuk heading, Inter untuk teks isi, dan IBM Plex Mono untuk label, navigasi, serta tombol.
- Urutan latar bagian: Hero gelap → Keahlian terang → Pengalaman gelap → Proyek terang → Pendidikan gelap → Kontak terang.
- Foto hero menyatu dengan latar gelap, sejajar tengah secara vertikal dengan konten hero, dan tidak boleh tertutup teks.
- Bahasa editorial ringkas, lugas, dan menghindari klise pemasaran.

### Token warna tema gelap

| Token | Nilai | Penggunaan |
|---|---|---|
| `ink` | `#0F0F0F` | Latar utama |
| `surface` | `#181818` | Kartu dan area terangkat |
| `line` | `#2A2A2A` | Garis pemisah |
| `paper` | `#FFFFFF` | Latar bagian terang dan teks utama pada latar gelap |
| `mist` | `#BDBDBD` | Subjudul dan teks isi |
| `ash` | `#8A8A8A` | Metadata singkat; jangan digunakan untuk paragraf panjang |
| `paper-hover` | `#E5E5E5` | Latar tombol saat warna diinvers pada hover/fokus |

Pastikan kontras teks minimal 4.5:1. Pola latar terang/gelap per bagian bukan toggle tema global; spesifikasi tema terang global tetap TBD.

### Tipografi

Gunakan Helvetica Neue untuk heading, Inter untuk teks isi, dan IBM Plex Mono untuk label, navigasi, serta tombol. Skala yang ditentukan dalam `design.md`:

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
- Desktop: margin luar panel hero 40–64px tanpa border putih.
- Layar di bawah 768px: margin luar panel hero 12px tanpa border.
- Setiap bagian mengisi tinggi viewport yang tersedia di bawah navbar tetap dan menjadi satu slide vertikal.
- Radius: panel hero 20px; panel/kartu 8px; tombol bersudut siku (0px); tautan navigasi boleh berbentuk pil 999px.
- Spasi: 4, 8, 16, 24, 40, 64, 96, dan 128px.

### Responsif

- **≥1024px:** layout penuh, navigasi di tengah, foto hero sekitar 40% lebar di sisi kanan dan sejajar tengah secara vertikal dengan blok konten hero.
- **768–1023px:** navigasi menjadi menu; foto hero sekitar 50% lebar dan sejajar tengah dengan konten hero.
- **<768px:** foto di atas dan teks di bawah; gunakan margin luar panel hero 12px tanpa border putih.
- Semua bagian dan kontrol harus tetap dapat digunakan pada layar kecil.
- Ikon LinkedIn, GitHub, dan Instagram tampil bersama label tautan kontak dan tetap memiliki nama yang dapat dibaca pembaca layar.

### Motion dan aksesibilitas

- Gunakan GSAP untuk animasi hero bertahap, reveal judul/garis serta seluruh konten dan item tiap bagian saat discroll, termasuk form, daftar, tautan, dan footer. Animasi teks hanya menggeser posisi; teks harus tetap terlihat sebelum, selama, dan setelah animasi.
- Animasi hero dan reveal semua konten tiap section berjalan kembali setiap kali section dimasuki; animasi tidak hanya berjalan sekali dan tidak boleh menyembunyikan konten saat section ditinggalkan.
- Semua tombol dan tautan yang ditata sebagai tombol menginversi warna saat hover dan fokus: pada latar gelap menjadi latar `paper-hover` dengan teks `ink`; pada latar terang menjadi latar `paper-hover` dengan teks `ink` dan border `ink`. Berlaku pada kontrol bahasa/menu, unduh CV, kirim pesan, serta tautan sosial bergaya tombol. Transisi warna 500ms dengan `cubic-bezier(0.23, 1, 0.32, 1)`.
- Hover tombol juga memberi lift/scale ringan selama 200ms. Underline navbar membentang saat hover atau fokus.
- Hormati `prefers-reduced-motion`.
- Pada `prefers-reduced-motion`, nonaktifkan smooth scroll dan gunakan snap proximity agar perpindahan tidak dipaksakan.
- Fokus keyboard harus terlihat dengan outline 2px dan offset 3px.
- Area sentuh minimal 44×44px.
- Semua foto memiliki alt text; semua kontrol harus dapat diakses melalui keyboard dan memiliki nama yang jelas.
- Pastikan kontras teks minimal 4.5:1 pada tema yang diterapkan.

## 6. Batasan implementasi yang diketahui

- Implementasi menggunakan React, TypeScript, Vite, Tailwind CSS, dan npm.
- Komponen disimpan di `website/src/components/`, aset di `website/src/assets/`, dan terjemahan di `website/src/i18n.ts`.
- Konten statis; kebutuhan backend, database, dan CMS belum ada.
- Hosting, domain, serta proses deployment **TBD**.
- `design.md` merujuk ke sticker sheet `components/button.html`, `components/card.html`, `components/list.html`, dan `components/typography.html`. File-file tersebut tidak tersedia; buat komponen React langsung berdasarkan arahan di `design.md`.

## 7. Kriteria penerimaan

- Website dibangun menggunakan React dan TypeScript, dan menampilkan bagian-bagian yang telah disepakati.
- Dua proyek ditampilkan tanpa filter; setiap proyek mendukung gambar, judul, informasi, serta tautan opsional sesuai data yang tersedia.
- Pengguna dapat mengganti bahasa melalui tombol navbar dan mengganti tema melalui toggle.
- Tema awal adalah gelap; spesifikasi tema terang disepakati sebelum tampilannya diimplementasikan.
- Latar bagian mengikuti urutan gelap/terang yang ditetapkan dan dimulai dari hero gelap.
- Scroll vertikal dan tautan navbar berpindah per bagian dengan snap; navbar tetap tersedia.
- Semua tombol dan tautan yang ditata sebagai tombol menginversi warna saat hover/fokus dengan transisi yang menghormati `prefers-reduced-motion`.
- Layout mengikuti breakpoint, grid, tipografi, bentuk, dan token tema gelap yang ditetapkan di atas.
- Navigasi, toggle, tautan, dan tombol unduh di Hero dapat diakses melalui keyboard; fokus terlihat dan target sentuh minimal 44×44px. Tombol unduh nonaktif dan menjelaskan statusnya sebelum berkas CV final tersedia.
- Form kontak memiliki label yang terhubung ke setiap field, layout responsif, dan keterangan bahwa pengiriman belum aktif; tidak ada pengiriman data sebelum tujuannya dikonfirmasi.
- Footer Kontak memiliki jarak visual yang cukup dari kelompok tautan sosial di atasnya.
- Animasi menghormati `prefers-reduced-motion`; kontras teks memenuhi minimal 4.5:1.
- Tidak ada data profil, kontak, aset, atau detail proyek yang dibuat-buat.

## 8. Keputusan yang masih perlu dikonfirmasi

| Keputusan | Status |
|---|---|
| Arah tema terang | Inversi monokrom |
| Nilai token, kontras, dan detail visual tema terang | TBD |
| Apakah pilihan tema disimpan saat pengguna kembali | Tidak; selalu mulai dari tema gelap |
| Bahasa awal saat halaman dibuka | Bahasa Indonesia |
| Penyimpanan bahasa pilihan | Tidak; kembali ke Bahasa Indonesia saat halaman dibuka ulang |
| Urutan bagian halaman | Hero → Keahlian → Pengalaman → Proyek → Pendidikan → Kontak; ringkasan profil dan ikon sosial juga tersedia di Hero |
| Aksi unduh CV | Tombol ditempatkan di Hero; berkas final belum tersedia sehingga tombol nonaktif |
| Bentuk nama hero | Kelvin Ananda Mirden© |
| Foto potret | Akan diberikan nanti |
| Perlakuan sebelum foto tersedia | Gunakan placeholder netral |
| Alt text foto | TBD sampai foto tersedia |
| Daftar keahlian | TBD; belum diberikan |
| Pengalaman | Section ditambahkan setelah Keahlian; isi/detail pengalaman belum diberikan (TBD). |
| Pendidikan | Sebagian terisi: dua institusi dan program studi sudah diberikan. Tahun pendidikan serta status (sedang berlangsung/lulus) masih TBD. |
| Data dan gambar untuk dua proyek; perilaku jika URL website proyek tidak tersedia | TBD |
| Tab tujuan tautan proyek | Tab baru |
| Tampilan proyek tanpa URL website | Card tetap ditampilkan tanpa tautan |
| Metode/detail kontak | Form nama, email untuk balasan, subjek, dan pesan; tautan LinkedIn, GitHub, dan Instagram tetap ditampilkan. Alamat email penerima tidak ditampilkan. |
| Tujuan pengiriman form kontak | Belum ditentukan; saat ini form hanya UI dan tombol kirim nonaktif |
| Berkas CV | Belum diberikan; tombol di Hero akan diaktifkan setelah berkas final tersedia |
| Format dan lokasi CV | TBD |
| Hosting dan domain | TBD |
| Penanganan file komponen yang dirujuk `design.md` | Buat komponen React langsung berdasarkan design.md; sticker sheet tidak diperlukan |
