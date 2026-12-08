# Links Cover

Tema [Hugo](https://gohugo.io) link-in-bio (gaya link.tree) minimalis yang dibangun dari [contoh Cover Bootstrap 5.3](https://getbootstrap.com/docs/5.3/examples/cover/) dan [Bootstrap Icons](https://icons.getbootstrap.com). Satu halaman, terpusat, gelap secara bawaan, dengan tumpukan tombol tautan sosial selebar penuh dan deretan ikon sosial tanpa label.

![Tangkapan layar Links Cover](https://raw.githubusercontent.com/tigefa4u/links-cover/main/images/screenshot.png)

## Fitur

- Tata letak Cover Bootstrap 5.3: kolom terpusat setinggi layar, konten di atas, footer menempel di bawah.
- Tombol tautan (halaman section `links/`) dirender selebar penuh dan bertumpuk, masing-masing dengan ikon Bootstrap, judul, dan deskripsi.
- Deret ikon sosial dari peta `params.social` yang sederhana — tanpa kode template per platform.
- Mode gelap/terang otomatis mengikuti OS, dengan tombol manual yang tersimpan di `localStorage`.
- Aset di-vendor: tanpa CDN eksternal, tetap berfungsi offline.
- Umpan RSS tautan Anda (`/index.xml`).
- Arketipe `hugo new link "nama"` untuk menambah tautan.
- **Latar belakang animasi Vanta NET** (three.js r134 di-vendor, bisa dikonfigurasi via `params.vanta`).
- Siap i18n (`site.Language.Locale`), responsif, halaman 404.
- **Multibahasa** (lihat [Konfigurasi](https://gohugo.io/configuration/languages/)): string UI Inggris + Indonesia bawaan, pengalih bahasa, params dan konten per bahasa. Lihat [dokumentasi konfigurasi (Indonesia)](https://example.org/docs/id/) / [English docs](https://example.org/docs/en/).

## Kebutuhan

- Hugo extended ≥ 0.130.0 (Hugo versi terbaru apa pun bisa; extended tidak wajib).
- Tanpa dependensi eksternal; Bootstrap 5.3.3 dan Bootstrap Icons 1.11.3 di-vendor di `static/vendor/`.

## Instalasi

Clone tema ke direktori themes situs Anda:

```sh
git clone https://github.com/tigefa4u/links-cover.git themes/links-cover
```

Atau tambahkan sebagai modul Hugo (sesuaikan path modul):

```toml
[module]
  [[module.imports]]
    path = "github.com/tigefa4u/links-cover"
```

Lalu set `theme = "links-cover"` di konfigurasi situs Anda.

## Mulai cepat

Salin example site dan jalankan:

```sh
cp -r themes/links-cover/exampleSite .
hugo server -D --themesDir ../..
```

Buka <http://localhost:1313>.

## Konfigurasi

```toml
baseURL = "https://example.org/"
title = "Ada Lovelace"
theme = "links-cover"
locale = "id-ID"

[params]
  description = "Bio singkat yang tampil di bawah nama."
  tagline = "Analis & insinyur"          # baris lead di bawah nama
  author = "Ada Lovelace"
  avatar = "/images/avatar.jpg"          # gambar persegi, dirender bulat
  favicon = "/images/avatar.svg"
  themeColor = "#0d1117"                 # meta theme-color
  footer = 'Dibuat dengan <a href="https://gohugo.io">Hugo</a>'  # HTML boleh; tampil di atas baris ©
  opengraph = true

  [params.social]                        # deret ikon tanpa label di beranda
    github = "https://github.com/example"
    x = "https://x.com/example"
    email = "mailto:ada@example.org"
    rss = "/index.xml"
```

Kunci peta `social` dipetakan ke Bootstrap Icons lewat `layouts/partials/social-icon.html` — tambahkan kunci apa pun, atau perluas partial itu untuk ikon Anda sendiri.

### Multibahasa

Links Cover sepenuhnya multibahasa. Definisikan bahasa di bawah `languages`:

```toml
[languages]
  [languages.en]
    locale = "en-US"
    label = "English"
    weight = 1
  [languages.id]
    locale = "id-ID"
    label = "Indonesia"
    weight = 2
```

- Setiap bahasa punya `locale`, `label` (dipakai pengalih bahasa yang dirender otomatis), dan `weight`.
- `params` per bahasa (description, tagline, …) menimpa nilai global:

```toml
[languages.id.params]
  description = "Penggemar Analytical Engine dan pemecah kode."
  tagline = "Analis & insinyur"
```

- Terjemahan konten ditaruh di folder bernama sesuai kunci bahasa: `content/id/links/github.md` untuk Indonesia.
- String antarmuka (Kembali, Buka tautan, Halaman tidak ditemukan, …) berada di `i18n/en.toml` (English) dan `i18n/id.toml` (Indonesia). Tambahkan bahasa apa pun sebagai `i18n/<lang>.toml`; kunci yang tidak ada akan memakai English.
- Pengalih bahasa dirender otomatis (kiri-atas) untuk situs multibahasa.

Panduan lengkap: [dokumentasi konfigurasi (Indonesia)](https://example.org/docs/id/) dan [Configuration docs (English)](https://example.org/docs/en/).

### Tautan

Setiap tautan adalah halaman di section `links` (atau `social`). Buat dengan arketipe:

```sh
hugo new links/github.md
```

Front matter:

```toml
---
title: "GitHub"
href: "https://github.com/example"   # tujuan; kosong → halamannya sendiri
icon: "bi-github"                    # opsional; dideteksi otomatis dari judul jika kosong
description: "Kode sumber dan proyek."
---
```

Isi halaman tautan sekaligus menjadi halaman detailnya (dirender dengan `single.html`).

### Latar belakang Vanta NET (opsional)

Animasi 3D [Vanta](https://github.com/tengbao/vanta) varian **NET** di belakang semua konten. `three.js r134` dan `vanta.net.min.js` di-vendor di `static/vendor/` — tanpa CDN.

```toml
[params.vanta]
  enabled = true
  color = "#7aa2f7"      # warna titik & garis
  backgroundColor = ""   # kosong → ikut tema (gelap/terang)
  points = 12            # jumlah titik per sumbu
  maxDistance = 22       # jarak garis antar titik
  spacing = 15           # jarak kisi titik
  showLines = true
  mouseControls = true
  touchControls = true
  gyroControls = false
```

Semua kunci opsional; nilai bawaan seperti di atas. Set `enabled = false` untuk mematikan. Warna latar menyesuaikan saat pengalih tema ditekan; `color` tetap.

## Metadata tema untuk themes.gohugo.io

Repo ini memuat semua yang dibutuhkan [galeri tema Hugo](https://themes.gohugo.io/):

- `theme.toml` dengan metadata
- `hugo.toml` yang mendeklarasikan versi Hugo yang didukung
- `images/screenshot.png` (1500×1000) dan `images/tn.png` (900×600)

## Lisensi

MIT. Bootstrap dan Bootstrap Icons © penulis masing-masing dan berlisensi MIT; salinan yang di-vendor menyertakan pemberitahuan hak cipta hulu.
