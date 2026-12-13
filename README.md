# Portofolio Muhammad Ilman Khakima — Telecommunications, RF, Network & AIoT Engineering

Website portofolio bergaya editorial-teknikal dan sinematik bertema biru untuk **Muhammad Ilman Khakima**, dilengkapi **Terminal AI interaktif (`ilman@rf-lab:~`)**, studi kasus proyek, galeri dokumentasi universal dengan lightbox, serta formulir kontak tervalidasi.

## Fitur Utama

- **Ritme Halaman Editorial-Teknikal**: Preloader bootloader RF (`1,4–1,8s`), Navbar adaptif dengan sliding pill, Hero interaktif dengan jam WIB real-time dan gelombang spektrum SVG, Marquee berlawanan arah, About dengan kartu metrik, galeri Proyek pinned horizontal scroll (dengan fallback snap carousel di mobile/reduced-motion), Experience bertab dengan accordion, Awards & Credentials, Tech Stack dengan tooltip hover/fokus, Expertise grid 8 sel, dan Contact/Footer.
- **Terminal AI + Perintah Lokal (`Ctrl+K`)**:
  - Perintah lokal instan (`help`, `whoami`, `about`, `projects`, `project <slug|nomor>`, `experience`, `education`, `skills`, `awards`, `certs`, `contact`, `cv`, `goto <section>`, `open <slug>`, `history`, `clear`, `lang id|en`, `exit`).
  - Simulasi bertema RF: `ping ilman` dan `scan spectrum` (animasi ASCII berlabel simulasi).
  - Mode AI streaming SSE lewat `POST /api/chat` dengan system prompt server-only, batasan panjang pesan (500 karakter), riwayat maksimal 10 pesan, pengecekan `Origin`, rate limit per IP (`10/menit`, `60/hari`), dan fallback lokal otomatis apabila `LLM_API_KEY` belum diisi atau layanan sedang tidak terjangkau.
- **Modal Dokumentasi Universal & Lightbox**: Terbuka untuk seluruh 17 entri (3 pekerjaan, 2 organisasi, 4 proyek, 5 penghargaan/hibah, 3 sertifikasi/HAKI), dilengkapi diagram `Input → Proses → Output` untuk proyek dan halaman rute statis `/projects/[slug]`.
- **Tanpa Warna Hijau**: Seluruh palet warna menggunakan token berbasis biru (`#F7F9FC`, `#07101F`, `#050811`, `#0B1120`, `#38BDF8`, `#22D3EE`, `#0369A1`, `#818CF8`) dengan kontras ≥ 4.5:1.

## Struktur Direktori

```text
src/
  app/
    api/
      chat/route.ts         # Endpoint AI streaming (OpenAI-compatible) + rate limit
      contact/route.ts      # Endpoint formulir kontak + validasi & anti-spam
    projects/[slug]/page.tsx
    globals.css             # Token warna, skala tipografi, animasi & reduced-motion
    layout.tsx              # Font Space Grotesk & JetBrains Mono, metadata, JSON-LD Person
    page.tsx                # Halaman utama server-rendered
    sitemap.ts              # Sitemap dinamis
  components/
    layout/                 # Preloader, Navbar
    modal/                  # DocumentationModal, Lightbox
    sections/               # Hero, Marquee, About, Projects, Experience, AwardsCredentials, TechStack, Expertise, ContactFooter
    terminal/               # TerminalWidget
    ui/                     # CustomCursor, MagneticButton, NoiseOverlay, PortfolioImage, Reveal, SkillIcon, Toast
  data/
    portfolioData.ts        # Sumber kebenaran tunggal seluruh data portofolio
  lib/
    commands.ts             # Parser perintah terminal, autocomplete, saran typo
    intent.ts               # Pencocokan kata kunci lokal (ID & EN) untuk mode offline
    prompt.ts               # Pembangun system prompt server & deteksi prompt injection
    rateLimit.ts            # Rate limiter Upstash Redis REST + fallback in-memory
  types/
    portfolio.ts            # Definisi tipe TypeScript universal (PortfolioItem, dll.)
```

## Menambahkan Konten atau Foto

1. **Foto & Berkas**:
   - Letakkan foto profil di `public/profile.jpg`.
   - Letakkan berkas CV di `public/cv.pdf`.
   - Letakkan gambar pratinjau Open Graph di `public/og-image.jpg`.
   - Letakkan foto dokumentasi di `public/docs/` sesuai nama pada `src/data/portfolioData.ts` (misal `rs-1.jpg`, `d3kat-1.jpg`, `project-rf-1.jpg`, `bnsp-1.jpg`, dst.). Jika foto belum tersedia, komponen otomatis menampilkan bingkai fallback teknis beserta nama file yang dibutuhkan.
2. **Menambah Proyek/Pengalaman/Sertifikasi**:
   - Edit `src/data/portfolioData.ts` dan tambahkan entri baru mengikuti tipe `PortfolioItem`. Seluruh section, modal, rute `/projects/[slug]`, sitemap, dan basis pengetahuan Terminal AI akan otomatis mengikuti.

## Instalasi & Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka `http://localhost:3000`.

### Variabel Lingkungan (`.env.local`)

| Variabel | Wajib | Keterangan |
| :--- | :---: | :--- |
| `LLM_BASE_URL` | Opsional | Endpoint kompatibel OpenAI, contoh `https://api.groq.com/openai/v1` |
| `LLM_API_KEY` | Opsional | Kunci API server-only (tidak dikirim ke browser) |
| `LLM_MODEL` | Opsional | ID model aktif, contoh `llama-3.3-70b-versatile` |
| `UPSTASH_REDIS_REST_URL` | Opsional | URL REST Upstash Redis untuk rate limit persisten di serverless |
| `UPSTASH_REDIS_REST_TOKEN` | Opsional | Token REST Upstash Redis |
| `RESEND_API_KEY` | Opsional | Kunci API Resend untuk mengirim email dari formulir kontak |
| `CONTACT_TO_EMAIL` | Opsional | Alamat tujuan email kontak (default: `ilmankima@gmail.com`) |
| `CONTACT_FROM_EMAIL` | Opsional | Alamat pengirim terverifikasi Resend |
| `CONTACT_WEBHOOK_URL` | Opsional | Alternatif webhook HTTP JSON jika tidak menggunakan Resend |
| `NEXT_PUBLIC_SITE_URL` | Opsional | URL canonical produksi untuk Open Graph, sitemap, dan cek Origin |

## Verifikasi Build

```bash
npm run lint
npm run build
```
