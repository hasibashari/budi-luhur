# Ekosistem Kesehatan Digital — Universitas Budi Luhur (`v1.1.0`)

### Portal Terpadu & Tiga Aplikasi Otonom (FEMORY, Pilluna, TEMANI)

Repositori ini berisi **1 Landing Page Portal Utama** dan **3 aplikasi fullstack otonom** berbasis React 19 + Vite + Express + TypeScript + PostgreSQL (Neon), lengkap dengan dukungan deployment serverless Vercel dan fitur PWA (*Service Worker* & Web Push).

---

## 🏛️ Arsitektur Ekosistem

Setiap aplikasi berjalan mandiri dan terisolasi penuh di level peramban (*browser storage key*) maupun basis data (*PostgreSQL logical database*):

| Komponen | Nama & Fokus Domain | Port Frontend | Port Backend | Database (Neon PG) | Auth Storage Key |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Landing Portal** | Portal Navigasi Utama (`frontend/`) | `http://localhost:5170` | - | - | - |
| **Aplikasi 1** | **FEMORY** — Pemantauan Tablet Tambah Darah (TTD) Remaja Putri (+ AI Gemini & Buddy Group) | `http://localhost:5173` | `http://localhost:4001` | `fe_tablet_app1` | `app1_auth_token` |
| **Aplikasi 2** | **Pilluna** — Pemantauan Konsumsi Pil & Catatan Kesehatan Harian (Tanpa AI) | `http://localhost:5174` | `http://localhost:4002` | `fe_tablet_app2` | `app2_auth_token` |
| **Aplikasi 3** | **TEMANI** — Pemantauan Imunisasi Tetanus Toksoid (TT1–TT5) & Verifikasi Bukti/Sertifikat (Tanpa AI) | `http://localhost:5175` | `http://localhost:4003` | `fe_tablet_app3` | `app3_auth_token` |

> **Catatan Referensi:** Direktori referensi `fe-tablet/` (jika berada di parent directory) tidak dimodifikasi dan dipertahankan sebagai acuan awal.

---

## 📂 Struktur Direktori

```text
budi-luhur/
├── apps/
│   ├── app1/                     # Aplikasi 1: FEMORY
│   │   ├── api/                  # Entrypoint Vercel Serverless
│   │   ├── frontend/             # React 19 + Vite + Tailwind (Port 5173)
│   │   ├── backend/              # Express + TS (Port 4001, DB: fe_tablet_app1)
│   │   ├── package.json          # Workspace scripts (frontend & backend)
│   │   └── vercel.json           # Konfigurasi routing & build Vercel
│   ├── app2/                     # Aplikasi 2: Pilluna
│   │   ├── api/                  # Entrypoint Vercel Serverless
│   │   ├── frontend/             # React 19 + Vite + Tailwind (Port 5174)
│   │   ├── backend/              # Express + TS (Port 4002, DB: fe_tablet_app2)
│   │   ├── package.json          # Workspace scripts (frontend & backend)
│   │   └── vercel.json           # Konfigurasi routing & build Vercel
│   └── app3/                     # Aplikasi 3: TEMANI
│       ├── api/                  # Entrypoint Vercel Serverless
│       ├── frontend/             # React 19 + Vite + Tailwind (Port 5175)
│       ├── backend/              # Express + TS (Port 4003, DB: fe_tablet_app3)
│       ├── package.json          # Workspace scripts (frontend & backend)
│       └── vercel.json           # Konfigurasi routing & build Vercel
├── frontend/                     # Landing Page Portal Utama (Port 5170)
├── GEMINI.md                     # Pedoman arsitektur proyek
└── README.md                     # Dokumentasi & panduan operasional
```

---

## ⚡ Prasyarat Sistem

1. **Node.js**: Versi `20.x` atau lebih baru (`node -v`).
2. **npm**: Versi `10.x` atau lebih baru (`npm -v`).
3. **Database & Layanan Eksternal**:
   - **Neon PostgreSQL** (masing-masing `DATABASE_URL` untuk `fe_tablet_app1`, `fe_tablet_app2`, `fe_tablet_app3`).
   - **SMTP Server** (mis. Gmail App Password) untuk pengiriman email konfirmasi pendaftaran dan pemulihan kata sandi.
   - **Google Gemini API Key** (khusus `app1` / FEMORY).
   - **VAPID Keys** untuk Web Push Notifications.

---

## 🚀 Panduan Instalasi & Menjalankan Proyek

Karena setiap komponen berdiri sebagai proyek/workspace mandiri (tidak ada root `package.json`), instalasi dan eksekusi dilakukan pada direktori masing-masing.

### 1. Konfigurasi Environment (`.env`)

Salin file `.env.example` menjadi `.env` di setiap frontend dan backend yang akan dijalankan:

- **Portal**: `frontend/.env.example` → `frontend/.env`
- **Backend App 1–3**: `apps/app{1,2,3}/backend/.env.example` → `apps/app{1,2,3}/backend/.env`
- **Frontend App 1–3**: `apps/app{1,2,3}/frontend/.env.example` → `apps/app{1,2,3}/frontend/.env`

Variabel penting pada backend:
- `DATABASE_URL`: Koneksi PostgreSQL Neon untuk masing-masing app.
- `JWT_SECRET`: Minimal 32 karakter acak (wajib pada `NODE_ENV=production`).
- `ALLOWED_ORIGINS`: Daftar origin frontend yang diizinkan untuk CORS.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `APP_PUBLIC_URL`: Konfigurasi email verifikasi & reset kata sandi.
- `VAPID_SUBJECT`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`: Kunci Web Push.
- `GEMINI_API_KEY` & `GEMINI_MODEL` (**khusus App 1**, default model: `gemini-2.5-flash`).

### 2. Instalasi Dependensi & Inisialisasi Database

Jalankan di masing-masing direktori aplikasi (`apps/app1`, `apps/app2`, `apps/app3`):

```bash
# Contoh untuk App 1 (ulangi untuk app2 dan app3)
cd apps/app1
npm install
npm run backend:db:init
npm run backend:db:seed
```

Untuk Portal Landing Page:

```bash
cd frontend
npm install
```

### 3. Menjalankan Server Development

Jalankan Portal maupun backend/frontend tiap aplikasi di terminal terpisah:

```bash
# Portal Landing Page (http://localhost:5170)
cd frontend && npm run dev

# App 1 - FEMORY (Backend :4001 | Frontend :5173)
cd apps/app1 && npm run dev:backend
cd apps/app1 && npm run dev:frontend

# App 2 - Pilluna (Backend :4002 | Frontend :5174)
cd apps/app2 && npm run dev:backend
cd apps/app2 && npm run dev:frontend

# App 3 - TEMANI (Backend :4003 | Frontend :5175)
cd apps/app3 && npm run dev:backend
cd apps/app3 && npm run dev:frontend
```

### 4. Build Production

```bash
# Portal Landing Page
cd frontend && npm run build

# Masing-masing App (contoh App 1)
cd apps/app1
npm run backend:build
npm run build
```

---

## 👥 Kredensial Akun Pengujian (Demo)

Setiap aplikasi dilengkapi akun bawaan hasil *seeding* mandiri:

### Role Pengguna / Siswi
- **Email:** `sarah@email.com`
- **Password:** `password123`

### Role Admin (Fasilitator UKS / Tenaga Kesehatan)
- **Email:** `admin@email.com`
- **Password:** `admin123`

---

## 🛡️ Fitur Utama, Keamanan & Isolasi

1. **Isolasi Database & Sesi Multi-Tab**:
   - Data antar aplikasi tersimpan di database terpisah (`fe_tablet_app1`, `fe_tablet_app2`, `fe_tablet_app3`) serta memakai storage key berbeda (`app1_auth_token`, `app2_auth_token`, `app3_auth_token`) sehingga pengguna dapat masuk ke beberapa aplikasi sekaligus di peramban yang sama.
2. **Autentikasi, Verifikasi Email & Rate Limiting**:
   - Pendaftaran akun baru memerlukan konfirmasi email melalui tautan token JWT berbatas waktu, disertai fitur kirim ulang verifikasi dan pemulihan kata sandi sekali pakai via `Nodemailer`.
   - Endpoint autentikasi dan konsultasi AI dilindungi `express-rate-limit`.
3. **Isolasi Fitur AI**:
   - **App 1 (FEMORY)** menggunakan Google Gemini AI (Konsultasi Asisten Virtual, Draf Artikel Admin, dan Smart Nudge) dengan API key tersimpan aman di backend.
   - **App 2 (Pilluna)** dan **App 3 (TEMANI)** **100% bebas AI** tanpa dependensi maupun integrasi Gemini.
4. **Dukungan Offline & Notifikasi (PWA)**:
   - Setiap frontend dilengkapi *Service Worker* untuk caching aset dan penanganan fetch offline serta integrasi Web Push (`web-push` VAPID).
5. **Validasi Lampiran Bukti Imunisasi (App 3)**:
   - Unggahan bukti imunisasi divalidasi berdasarkan *magic bytes* (`JPG`, `PNG`, `WEBP`, `PDF`) dengan batas ukuran maksimal 3 MB.
