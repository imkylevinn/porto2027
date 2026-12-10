---
name: "Portofolio Monokrom Editorial"
description: "Sistem desain monokrom editorial yang tenang, percaya diri, dan sinematik untuk portofolio personal berbasis tipografi besar dan potret hitam-putih."
---

## Overview

Portofolio personal yang tenang, percaya diri, dan sinematik. Hanya hitam, putih, dan abu-abu. Karakternya datang dari nama berukuran sangat besar dan foto potret hitam-putih yang menyatu dengan latar.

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
- **paper (`#FFFFFF`):** Judul, tombol utama, bingkai putih hero, dan latar penutup bagian kontak.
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

## Typography

Satu keluarga font: **Poppins** (fallback `system-ui, sans-serif`). Hierarki tipografi mengandalkan skala ukuran yang kontras antara display hero yang masif, judul bagian, subjudul ringan, dan teks isi yang lega.

```yaml
typography:
  display-lg:
    fontFamily: "Poppins"
    fontSize: 112px
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: -0.03em
  display-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Poppins"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "Poppins"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.01em
  title-lg:
    fontFamily: "Poppins"
    fontSize: 24px
    fontWeight: 300
    lineHeight: 1.4
    letterSpacing: 0em
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.7
    letterSpacing: 0em
  label-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0em
  label-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0.02em
```

## Layout & Spacing

Menggunakan grid 12 kolom dengan gutter 24px dan lebar maksimum 1280px. Panel hero dibingkai border putih 16px dengan margin luar 40–64px pada desktop (12px pada layar < 768px dengan bingkai putih 8px).

Penyesuaian responsif:
- `>= 1024px`: Tata letak penuh, navigasi di tengah, foto hero ±40% lebar menempel di kanan bawah.
- `768–1023px`: Navigasi menjadi menu, foto hero 50% lebar.
- `< 768px`: Foto di atas, teks di bawah, bingkai putih 8px, margin luar 12px.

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

Tanpa bayangan. Kedalaman berasal sepenuhnya dari perbedaan nada gelap antara `ink` (`#0F0F0F`) dan `surface` (`#181818`), serta garis pemisah tipis `line` (`#2A2A2A`). Bagian kontak penutup menggunakan pembalikan kontras penuh dengan latar `paper` (`#FFFFFF`) dan teks `ink` (`#0F0F0F`).

## Shapes

Bingkai membulat membuat halaman terasa seperti sebuah karya yang dipajang.
- Bingkai panel hero: `20px`
- Panel dalam dan kartu karya: `8px`
- Tombol utama dan sekunder: `999px` (pil)

```yaml
rounded:
  frame: 20px
  panel: 8px
  pill: 999px
```

## Motion & Micro-interaction

Gerakan bersifat halus, tenang, dan selalu menghormati `prefers-reduced-motion`.
- Saat halaman dimuat: nama naik 24px sambil muncul (700ms), lalu foto muncul perlahan.
- Hover pada tombol dan kartu karya: transisi 200ms (foto karya bertransisi dari hitam-putih ke berwarna saat hover).
- Fokus keyboard wajib terlihat jelas: `outline: 2px solid` warna teks dengan `offset 3px`. Area sentuh minimal 44×44px.

```yaml
motion:
  hero-reveal:
    duration: 700ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  hover-transition:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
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
- Gunakan foto berkualitas tinggi dengan peleburan tepi yang halus ke latar gelap dan teks alternatif pada semua foto.

**Hindari:**
- Gradien warna-warni.
- Bayangan tebal.
- Banyak jenis font (hanya Poppins).
- Ikon dekoratif yang tidak perlu.
- Teks menimpa wajah pada foto potret.
