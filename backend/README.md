# Al-Qur'an Digital Indonesia Platform
**Copyright © 2026 faisholcoding. All Rights Reserved.**

![Project Status](https://img.shields.io/badge/Status-Active_Development-green)
![Laravel](https://img.shields.io/badge/Backend-Laravel_12-red)
![Filament](https://img.shields.io/badge/Admin-Filament_v3-orange)
![Database](https://img.shields.io/badge/DB-MySQL_Offline_First-blue)

## 📌 1. Overview Project
Aplikasi ini adalah platform Al-Qur'an digital yang dirancang dengan arsitektur **Offline-First**. Berbeda dengan aplikasi web biasa yang selalu bergantung pada API eksternal setiap kali request, aplikasi ini menyimpan seluruh data (Surat, Ayat, Tafsir, Audio) di database internal sendiri.

Tujuannya adalah performa yang sangat cepat, independensi data, dan kemampuan manajemen konten penuh melalui Admin Panel.

---

## 🔄 2. Business Process & User Flow (Alur Bisnis)

### A. Sistem Data (Offline First Architecture)
1.  **Data Acquisition (Seeding)**:
    *   Sistem menarik data mentah dari API Kemenag/EQuran `(api.equran.id)` **satu kali saja** menggunakan `QuranImportSeeder`.
    *   Data diproses dan dinormalisasi ke dalam tabel: `surats`, `ayats`, `tafsirs`, dan `audio_recitations`.
2.  **Data Storage**:
    *   Seluruh teks Arab, Latin, Terjemahan, dan Tafsir disimpan di Database MySQL lokal.
3.  **Data Serving**:
    *   API Backend (`QuranController`) melayani frontend langsung dari Database, menjadikan response time < 50ms (dibandingkan request HTTP eksternal yang bisa > 500ms).

### B. Alur Pengguna (User Flow)
1.  **Guest / Pengguna Umum**:
    *   Bisa membaca Al-Qur'an (Surat & Ayat).
    *   Bisa melihat Jadwal Shalat (Database/Calculation).
    *   Bisa mencari kumpulan Doa.
    *   **Tanpa Login**.
2.  **Registered User (Member)**:
    *   **Register/Login** via API.
    *   **Bookmark**: Menyimpan ayat, surat, atau doa favorit.
    *   **Preferences**: Mengatur mode gelap/terang, ukuran font, dan status bacaan terakhir (*Last Read*).
3.  **Administrator**:
    *   Login ke **Admin Panel** (`/admin`).
    *   Mengelola Data Master (Edit Typo Ayat, Tambah Doa Baru).
    *   Memantau User.
    *   Mengelola Jadwal Shalat manual jika perlu.

---

## 🛠 3. Technical Stack
*   **Backend Framework**: Laravel 12
*   **Admin Panel**: FilamentPHP v3 (Running on Laravel 12)
*   **Database**: MySQL
*   **Authentication**: Laravel Sanctum (API) & Filament Auth (Admin)
*   **External Data Source** (For Seeding only): EQuran.id API

---

## 🚀 4. Installation & Setup Guide (Step-by-Step)

Ikuti langkah ini untuk menjalankan proyek dari nol.

### Prasyarat
*   PHP 8.2+
*   Composer
*   MySQL Database
*   Node.js (Optional, only for asset building)

### Langkah 1: Clone & Install Dependencies
```bash
git clone https://github.com/faisholcoding/alquran-digital.git
cd backend
composer install
npm install && npm run build
```

### Langkah 2: Konfigurasi Environment
Salin file `.env.example` ke `.env` dan sesuaikan koneksi database.
```bash
cp .env.example .env
# Edit DB_DATABASE, DB_USERNAME, DB_PASSWORD di .env
php artisan key:generate
```

### Langkah 3: Database & Migration
Buat struktur tabel di database.
```bash
php artisan migrate
```

### Langkah 4: Data Population (Initiation)
Ini adalah langkah krusial untuk mengisi database Al-Qur'an (6000+ ayat).
**PENTING**: Pastikan koneksi internet stabil untuk proses ini.

```bash
# 1. Menarik data Al-Qur'an (Surat, Ayat, Tafsir)
php artisan db:seed --class=QuranImportSeeder

# 2. Menarik data Doa Harian
php artisan db:seed --class=DoaSeeder

# 3. Menarik data Jadwal Shalat (Sample)
php artisan db:seed --class=PrayerTimeSeeder
```

### Langkah 5: Buat Admin User
Jika belum dibuatkan oleh seeder.
```bash
php artisan make:filament-user
# Ikuti instruksi di layar (Nama, Email, Password)
```
Atau gunakan user default seeder jika ada: `admin@alquran.id` / `password`.

### Langkah 6: Jalankan Server
```bash
php artisan serve
```
*   **API URL**: `http://localhost:8000/api`
*   **Admin Panel**: `http://localhost:8000/admin`

---

## 📋 5. Task Planning & Implementation Roadmap

Berikut adalah status pengerjaan fitur (*Task List*).

### ✅ Phase 1: Foundation (Selesai)
- [x] Instalasi Laravel 12.
- [x] Setup Database Schema (Users, Bookmarks, Preferences).
- [x] Setup Filament Admin Panel.
- [x] Konfigurasi Authentication (Sanctum).

### ✅ Phase 2: Core Data Structure (Selesai)
- [x] Create Model `Surat`, `Ayat`, `Tafsir`.
- [x] Create Migrations & Relations.
- [x] **Implementasi QuranImportSeeder** (Engine sinkronisasi data pintar).
- [x] Filament Resource: `SuratResource` (Admin management).
- [x] Filament Resource: `AyatResource` (Admin management).

### ✅ Phase 3: API Development (Selesai)
- [x] API Auth (Register, Login, Logout).
- [x] API Public: Get All Surat (From DB).
- [x] API Public: Get Detail Surat + Ayat (From DB).
- [x] API Public: Get Doa List.
- [x] API Protected: Manage Bookmarks.
- [x] API Protected: Update User Preferences.

### 🚧 Phase 4: Frontend Integration (Next Step)
- [ ] Integrasi Login/Register UI dengan API.
- [ ] Ubah Fetch Logic di Frontend dari API Eksternal ke API Lokal (`localhost`).
- [ ] Fitur Bookmark di Frontend (Halaman 'Disimpan').
- [ ] Fitur Last Read (Penanda bacaan terakhir).

### 📝 Phase 5: Optimization & Launch
- [ ] Indexing Database untuk pencarian cepat.
- [ ] Caching Response Redis (Optional).
- [ ] Deployment ke Production Server (VPS/Shared Hosting).

---

## 🛡 License & Copyright
Project ini dikembangkan untuk tujuan pembelajaran dan portfolio.
**Copyright © 2026 faisholcoding.**
Dilarang mempublikasikan ulang source code ini sebagai produk komersial tanpa izin tertulis.
