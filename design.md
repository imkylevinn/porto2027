---
name: "Portofolio Monokrom Editorial"
description: "Sistem desain monokrom editorial yang tenang, percaya diri, dan sinematik untuk portofolio personal berbasis tipografi besar dan potret hitam-putih."
---

## Overview

Portofolio personal yang tenang, percaya diri, dan sinematik. Hanya hitam, putih, dan abu-abu. Karakternya datang dari nama berukuran sangat besar, foto potret hitam-putih yang menyatu dengan latar, serta ritme bidang gelap dan terang.

Prinsip utama:
- Tanpa warna aksen. Hierarki dibangun dari ukuran, ketebalan, dan kontras.
- Ruang kosong dibiarkan lega.
- Satu fokus per layar.
- Bingkai membulat membuat halaman terasa seperti sebuah karya yang dipajang.

## Colors

Palet monokrom murni tanpa warna aksen. Kontras dibangun melalui gradasi gelap (`ink`, `surface`, `line`) dan terang (`paper`, `mist`, `ash`). Kontras teks minimal 4.5:1; jangan gunakan `ash` untuk paragraf panjang.

- **ink (`#0F0F0F`):** Latar utama halaman.
- **surface (`#181818`):** Kartu dan area terangkat.
- **line (`#2A2A2A`):** Garis pemisah tipis.
- **paper (`#FFFFFF`):** Bidang terang dan teks utama pada bidang gelap.
- **paper-hover (`#E5E5E5`):** Latar tombol saat warna diinvers pada hover/fokus.
- **mist (`#BDBDBD`):** Subjudul dan teks isi.
- **ash (`#8A8A8A`):** Keterangan kecil dan metadata singkat.

```yaml
colors:
  ink: "#0F0F0F"
  on-ink: "#FFFFFF"
  surface: "#181818"
  on-surface: "#FFFFFF"
  line: "#2A2A2A"
  paper: "#FFFFFF"
  on-paper: "#0F0F0F"
  paper-hover: "#E5E5E5"
  mist: "#BDBDBD"
  ash: "#8A8A8A"
```

## Section Surfaces

Latar berganti terang dan gelap per bagian, dimulai dari hero gelap. Setiap bagian menjadi satu slide vertikal dengan scroll snap; navbar tetap menempel di bagian atas.

1. Hero — `ink`
2. Keahlian — `paper`
3. Pengalaman — `ink`
4. Proyek — `paper`
5. Pendidikan — `ink`
6. Kontak — `paper`

Teks memakai `on-ink` di bidang gelap dan `on-paper` di bidang terang. Pola ini adalah ritme permukaan dalam satu halaman, bukan toggle tema.
Slide dengan konten yang melebihi tinggi viewport tetap dapat digulir sampai akhir sebelum snap ke bagian berikutnya.
Tombol unduh CV berada di Hero. Footer ditempatkan di bagian bawah slide Kontak.

## Typography

Gunakan **Helvetica Neue** (fallback `Helvetica, Arial, sans-serif`) untuk display dan heading, **Inter** (fallback `Helvetica Neue, Arial, sans-serif`) untuk teks isi, serta **IBM Plex Mono** (fallback `ui-monospace, monospace`) untuk label, navigasi, dan tombol. Hierarki tipografi mengandalkan skala ukuran yang kontras antara display hero yang masif, judul bagian, label, dan teks isi yang lega.

```yaml
typography:
  display-lg:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: 112px
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: -0.03em
  display-lg-mobile:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-md:
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.01em
  title-lg:
    fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif'
    fontSize: 24px
    fontWeight: 300
    lineHeight: 1.4
    letterSpacing: 0em
  body-lg:
    fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif'
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.7
    letterSpacing: 0em
  label-md:
    fontFamily: 'IBM Plex Mono, ui-monospace, monospace'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0em
  label-sm:
    fontFamily: 'IBM Plex Mono, ui-monospace, monospace'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0.02em
```

## Layout & Spacing

Menggunakan grid 12 kolom dengan gutter 24px dan lebar maksimum 1280px. Panel hero tanpa border putih, dengan margin luar 40–64px pada desktop dan 12px pada layar < 768px. Konten dimulai dekat bagian atas panel; foto hero di sisi kanan disejajarkan ke tengah blok konten secara vertikal.

Penyesuaian responsif:
- `>= 1024px`: Tata letak penuh, navigasi di tengah, foto hero ±40% lebar menempel di kanan bawah.
- `768–1023px`: Navigasi menjadi menu, foto hero 50% lebar.
- `< 768px`: Foto di atas, teks di bawah, margin luar panel hero 12px tanpa border.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 96px
  4xl: 128px
```

## Elevation & Depth

Tanpa bayangan. Kedalaman berasal sepenuhnya dari perbedaan nada gelap antara `ink` (`#0F0F0F`) dan `surface` (`#181818`), serta garis pemisah tipis `line` (`#2A2A2A`). Bagian berlatar terang menggunakan `paper` (`#FFFFFF`) dan teks `ink` (`#0F0F0F`). Tombol menginversi warna saat hover/fokus dengan tetap menjaga kontras terhadap bidang tempat tombol berada.

## Shapes

Bingkai membulat membuat halaman terasa seperti sebuah karya yang dipajang.
- Bingkai panel hero: `20px`
- Panel dalam dan kartu karya: `8px`
- Tombol utama dan sekunder: `0px` (sudut siku)
- Tautan navigasi: `999px` (pil)

```yaml
rounded:
  frame: 20px
  panel: 8px
  button: 0px
  pill: 999px
```

## Motion & Micro-interaction

Gerakan memakai GSAP, bersifat halus, tenang, dan selalu menghormati `prefers-reduced-motion`.
- Saat halaman dimuat: judul hero naik 36px selama 850ms; subjudul menyusul, lalu placeholder foto scale dari 1.04 ke 1. Teks tetap terlihat sebelum dan selama animasi.
- Saat bagian masuk viewport: heading naik 32px; garis bagian membentang; seluruh konten dan item yang tersedia, termasuk daftar, teks, field form, tautan, dan footer, masuk berurutan. Jangan menyetel opacity/visibility teks menjadi tersembunyi; konten harus tetap terbaca bahkan jika animasi belum berjalan atau section ditinggalkan.
- Animasi hero dan bagian diulang setiap kali slide dimasuki kembali, termasuk ketika pengguna kembali ke slide sebelumnya.
- Navbar masuk dengan stagger; menu mobile turun dan itemnya masuk berurutan.
- Semua tombol dan tautan yang ditata sebagai tombol menginversi warna saat hover/fokus ke `paper-hover` (`#E5E5E5`) dengan teks `ink` selama 500ms menggunakan timing `cubic-bezier(0.23, 1, 0.32, 1)`. Pada bidang terang, pertahankan border `ink`. Ini berlaku untuk kontrol bahasa/menu, tombol unduh CV, tombol kirim pesan, serta tautan sosial bergaya tombol.
- Tombol dan tautan juga mendapat lift/scale ringan selama 200ms.
- Underline navbar membentang saat hover/fokus dengan GSAP.
- Dalam mode reduced motion, animasi GSAP dan transisi warna dinonaktifkan; keadaan hover/fokus tetap terlihat tanpa animasi.
- Slider tetap dapat digunakan dengan keyboard dan sentuhan; gunakan snap proximity dan matikan smooth scroll saat `prefers-reduced-motion` aktif.
- Fokus keyboard wajib terlihat jelas: `outline: 2px solid` warna teks dengan `offset 3px`. Area sentuh minimal 44×44px.

```yaml
motion:
  hero-reveal:
    duration: 850ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  hover-transition:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hover-lift:
    duration: 200ms
    delay: 0ms
    timingFunction: power2.out
```

## Voice & Content Strategy

Bahasa editorial dalam Bahasa Indonesia yang ringkas, tenang, dan percaya diri—menghindari kata klise pemasaran. Nama depan diikuti simbol `©` dengan ukuran yang sama dengan huruf sebagai ciri khas. Judul bagian menggunakan sentence case atau title case yang konsisten, dengan deskripsi singkat yang lugas.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

**Lakukan:**
- Biarkan nama mendominasi layar hero.
- Jaga palet monokrom murni (`ink`, `surface`, `line`, `paper`, `mist`, `ash`).
- Pertahankan urutan bidang gelap/terang dari Hero hingga Kontak; tombol unduh CV menjadi aksi di Hero, bukan section tersendiri.
- Pastikan tombol membalik warna dengan kontras yang sesuai pada bidang gelap maupun terang.
- Gunakan foto berkualitas tinggi dengan peleburan tepi yang halus ke latar gelap dan teks alternatif pada semua foto.

**Hindari:**
- Gradien warna-warni.
- Bayangan tebal.
- Menggunakan font selain Helvetica Neue untuk heading, Inter untuk teks isi, atau IBM Plex Mono untuk label/navigasi/tombol.
- Ikon dekoratif yang tidak perlu.
- Teks menimpa wajah pada foto potret.
