# Website Portofolio (Tailwind + Lucide Icons)

Tanpa build: Tailwind CSS dan ikon Lucide dimuat lewat CDN (butuh internet).

## Struktur
- `index.html` — semua konten; isi setiap `<!-- ... -->`
- `js/script.js` — ikon, menu mobile, mode gelap, animasi
- `assets/foto.jpg` — foto profil
- `assets/projects/proyek-1.jpg`, `proyek-2.jpg`, ... — screenshot tiap proyek (rasio 16:10 paling pas)

## Gambar & ikon proyek
- Kalau file gambar proyek belum ada, kartu otomatis menampilkan ikon.
- Ganti ikon dengan mengubah `data-lucide="..."`, mis. `globe` (web), `smartphone` (mobile),
  `brain` (AI/ML), `database`, `gamepad-2` (game), `shopping-cart`, `calendar`, `shield`.
  Daftar lengkap: https://lucide.dev/icons

## Warna
Ubah `colors.accent` di `<script>` tailwind.config pada `<head>`.

## Produksi (opsional)
CDN Tailwind cocok untuk portofolio pribadi. Untuk performa maksimal, build dengan Tailwind CLI:
`npx tailwindcss -o css/style.css --minify` lalu ganti script CDN dengan `<link rel="stylesheet" href="css/style.css">`.

## Deploy
Unggah folder ke Vercel, Netlify, atau GitHub Pages.

## CV dari Google Docs
1. Di Google Docs: Bagikan → Akses umum → "Siapa saja yang memiliki link" (Pelihat).
2. Ambil ID dari link: docs.google.com/document/d/**ID_DOKUMEN**/edit
3. Di index.html, ganti ID_DOKUMEN pada tombol "Unduh CV".
   Link `/export?format=pdf` membuat pengunjung langsung mengunduh CV sebagai PDF.

## Tech Stack, Tools, dan Quick Facts
- Icon di Tech Stack dan Tools adalah SVG inline di `index.html` (tidak butuh internet). Untuk menambah, salin satu blok `<div tabindex="0" class="group relative ...">` dan ganti `<svg>` serta teks tooltip-nya.
- Tambahkan `border-dashed` pada tile untuk menandai teknologi yang sedang dipelajari.
- Quick Facts ada 8 kartu (2 baris di layar lebar). Ubah teks `<dt>` (label) dan `<dd>` (isi) sesuai kebutuhan.

## Link proyek
Di tiap kartu proyek, tambahkan blok ini sebelum `</div>` penutup isi kartu:
`<div class="mt-5 flex gap-5 text-sm font-medium text-accent dark:text-accent-light"><a href="LINK_DEPLOY" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 hover:underline"><i data-lucide="external-link" class="w-4 h-4"></i> Demo</a><a href="LINK_GITHUB" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 hover:underline"><i data-lucide="github" class="w-4 h-4"></i> Kode</a></div>`
(hapus salah satu tombol kalau hanya punya satu link). Screenshot proyek: `assets/projects/proyek-1.jpg` sampai `proyek-6.jpg`, sesuai urutan kartu.
