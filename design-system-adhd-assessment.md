# Design System — Web Asesmen ADHD
> Diturunkan dari referensi landing page "aware.mind" (mode light & dark). Warna adalah estimasi visual dari gambar — sesuaikan lagi pakai color picker kalau butuh presisi 100%.

---

## 1. Ringkasan Gaya
- **Vibe**: hangat, calming, tidak medis-kaku → cocok untuk topik sensitif seperti ADHD.
- **Karakter visual**: rounded corners besar, pill button dengan hard-shadow (neubrutalist ringan), foto potret real + ilustrasi flat line-art sebagai selingan.
- **Dua tema**: Light (cream) & Dark (near-black), warna aksen (hijau/teal/kuning) **tetap sama** di kedua mode — cuma background & teks yang invert.

---

## 2. Color Tokens

| Token | Light Mode | Dark Mode | Pemakaian |
|---|---|---|---|
| `bg-base` | `#F6F3E7` (cream) | `#0E1310` (near-black) | Background utama section |
| `bg-surface` | `#FFFFFF` / cream card | `#161B18` | Card, navbar |
| `text-primary` | `#1B241B` (hijau tua-hitam) | `#F5F3E7` | Heading & body |
| `text-secondary` | `#5C6660` | `#B7BFB9` | Paragraf sekunder |
| `accent-green` | `#2F5D3A` | `#5FA86A` | Logo, link aktif, underline |
| `accent-lime` | `#C7E86C` | `#C7E86C` | Tombol primary |
| `accent-teal` | `#5FC9C0` | `#5FC9C0` | Banner CTA sekunder |
| `accent-yellow` | `#F2C230` | `#F2C230` | Hard-shadow di tombol, border aksen |
| `badge-pink/lavender/mint` | pastel muda | pastel muda (tetap terang di dark mode) | Tag kategori |

**Prinsip:** hanya 1–2 warna aksen "loud" per section (lime/teal), sisanya netral. Ini penting untuk mengurangi overstimulasi visual bagi user ADHD.

---

## 3. Tipografi

| Level | Font (rekomendasi) | Weight | Size (desktop) | Contoh |
|---|---|---|---|---|
| Display/H1 | Poppins / Quicksand (rounded geometric) | Bold 700 | 48–56px | "Mental Health is not a..." |
| H2 | sama | SemiBold 600 | 28–32px | Judul section |
| Body | Inter / Public Sans | Regular 400 | 15–16px | Paragraf deskripsi |
| Label/Badge | Inter | Medium 500 | 12–13px | "Psychologist" tag |
| Button | Poppins | SemiBold 600 | 14–15px | "Schedule Appointment" |

Line-height longgar (1.4–1.6) untuk body — bantu keterbacaan, prioritas tinggi buat target audiens ADHD.

---

## 4. Spacing & Radius

| Elemen | Value |
|---|---|
| Grid dasar | 8px |
| Radius card besar | 32–40px |
| Radius button (pill) | 999px (full) |
| Radius badge | 999px |
| Gap antar section | 80–120px |
| Max content width | ~1200px |

---

## 5. Komponen Utama

### 5.1 Navbar
Logo kiri + menu tengah/kanan + 1 CTA pill di ujung kanan ("Need Help?"). Transparan, ikut warna bg section.

### 5.2 Hero (2 kolom)
- Kiri: 2–3 badge kategori → H1 (2 warna, 1 kata di-highlight + underline coret tangan) → paragraf pendek → 1 CTA primary + 1 trust-indicator ("95% success rate").
- Kanan: foto/ilustrasi dalam rounded frame besar, **floating card** kecil di pojok (statistik), **floating chat widget** di bawah — pola "anchor besar + 2 elemen mengambang" ini bisa dipakai ulang di halaman lain (misal hero hasil asesmen).

### 5.3 Button
- **Primary**: pill, fill lime, border hitam tipis, hard-shadow offset kuning di belakang (efek "nempel").
- **Secondary/CTA banner**: pill putih di atas background teal.

### 5.4 Two-column band (bawah hero)
Card kiri (foto + headline pendek) berdampingan dengan card kanan (background teal solid + CTA). Dipakai sebagai pengulangan pola "informasi + aksi" di seluruh sistem.

### 5.5 Footer/Contact
Nama+role penulis, headline besar, email kontak, ilustrasi line-art, baris social links dengan icon.

---

## 6. Adaptasi ke Web Asesmen ADHD

| Elemen asli | Adaptasi untuk asesmen ADHD |
|---|---|
| Nav: Councilors, Hospitals, Success Story, Blog, About Us | **Tes ADHD, Untuk Profesional, Cerita Pengguna, Artikel, Tentang Kami** |
| CTA "Need Help?" | **"Mulai Tes"** atau **"Konsultasi"** |
| Badge Psychologist/Psychiatrist/Psychoanalyst | **Untuk Dewasa / Untuk Anak / Untuk Profesional** |
| H1 "Mental Health is not a Destination, but a Process" | **"Fokus Bukan Soal Usaha, Tapi Cara Kerja Otakmu."** (contoh, bisa disesuaikan riset) |
| Trust indicator "95% success rate" | **"10 menit • berbasis DSM-5 / ASRS • hasil instan"** |
| Chat widget "Hello" | Bisa jadi **preview pertanyaan tes** ("Q1 dari 18") — reuse posisi floating widget yang sama |
| Stat card "10M+ helping people" | **"500K+ orang sudah tes"** atau jumlah asesmen selesai |
| Footer "Let's discuss your project" | **"Butuh bantuan interpretasi hasil?"** + email/CTA konsultasi |

---

## 7. Prinsip ADHD-Friendly (tambahan di luar visual asli)

1. **Satu CTA fokus per layar** — jangan taruh >1 tombol besar bersaing di viewport yang sama.
2. **Progress indicator wajib** di flow tes (mis. "3/18") — pola floating card di hero bisa jadi cetakan untuk ini.
3. **Toggle dark/light tetap dipertahankan** — bantu user sensitif cahaya/kontras.
4. **Chunking konten**: paragraf pendek (2–3 baris), gunakan bullet, hindari wall of text.
5. **Animasi minim & bisa dimatikan** — no autoplay carousel, no efek yang looping tanpa henti.
6. **Font size adjustable** & kontras teks minimal AA (4.5:1).
7. **Timer soal (jika ada) harus terlihat jelas & bisa di-pause**, bukan tekanan tersembunyi.
8. **Micro-feedback tiap jawaban terpilih** (mis. warna badge nyala) — bantu working memory, konsisten dengan gaya badge asli.

---

## 8. Token Siap Pakai (CSS Variables)

```css
:root {
  --bg-base: #F6F3E7;
  --bg-surface: #FFFFFF;
  --text-primary: #1B241B;
  --text-secondary: #5C6660;
  --accent-green: #2F5D3A;
  --accent-lime: #C7E86C;
  --accent-teal: #5FC9C0;
  --accent-yellow: #F2C230;
  --radius-card: 36px;
  --radius-pill: 999px;
  --space-section: 96px;
}

.dark {
  --bg-base: #0E1310;
  --bg-surface: #161B18;
  --text-primary: #F5F3E7;
  --text-secondary: #B7BFB9;
  /* accent-* tetap sama di kedua mode */
}
```

---

## 9. Cara Pakai di Seluruh Sistem
1. Import token di atas sebagai base (CSS vars / Tailwind `theme.extend.colors`).
2. Semua halaman (landing, halaman tes, hasil, dashboard) pakai komponen dasar yang sama: navbar, pill-button, badge, floating-card.
3. Pola "hero anchor besar + widget mengambang" dipakai ulang untuk halaman hasil tes (skor besar di tengah + insight card mengambang).
4. Dark mode di-toggle lewat class `.dark` di root, bukan duplikat komponen.
