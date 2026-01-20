# Al-Qur'an ID - Platform Al-Qur'an Digital Premium

Al-Qur'an ID adalah platform digital modern untuk membaca Al-Qur'an, melihat jadwal shalat, dan kumpulan doa harian dengan antarmuka yang mewah (premium), bersih, dan responsif. Dibangun menggunakan teknologi terbaru **Laravel 12** untuk backend dan **React + Vite** untuk frontend.

---

## 📋 Daftar Isi
- [Fitur Utama](#-fitur-utama)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Arsitektur & Skema Database](#-arsitektur--skema-database)
- [Alur Proses (Development ke Production)](#-alur-proses-development-ke-production)
- [Instalasi & Penggunaan](#-instalasi--penggunaan)

---

## 🌟 Fitur Utama

### 1. Al-Qur'an Digital
- **Baca Al-Qur'an 30 Juz**: Teks Arab yang jelas (Amiri/Scheherazade), transliterasi Latin, dan terjemahan Bahasa Indonesia.
- **Audio Murottal**: Pemutaran audio per ayat untuk membantu hafalan dan perbaikan tajwid.
- **Navigasi Cepat**: Pencarian surat dan navigasi antar juz/halaman.

### 2. Jadwal Shalat
- **Akurat**: Perhitungan waktu shalat berdasarkan lokasi pengguna (Latitude/Longitude).
- **Countdown**: Hitung mundur menuju waktu shalat berikutnya.

### 3. Kumpulan Doa
- **Kategori Lengkap**: Doa harian, dzikir pagi petang, dan doa-doa sunnah lainnya.
- **Favorite**: Simpan doa favorit untuk akses cepat (Fitur Member).

### 4. Admin Panel (Filament)
- Manajemen konten Surat, Ayat, dan Doa.
- Manajemen Pengguna dan Role (Admin/User).

---

## 🛠 Teknologi yang Digunakan

### Backend (API & Admin)
- **Framework**: [Laravel 12](https://laravel.com)
- **Admin Panel**: [FilamentPHP v3](https://filamentphp.com)
- **Authentication**: Laravel Sanctum
- **Database**: MySQL

### Frontend (User Interface)
- **Framework**: [React 19](https://react.dev)
- **Build Tool**: [Vite](https://vitejs.dev)
- **Styling**: [Tailwind CSS v3.4](https://tailwindcss.com) (Custom "Emerald & Gold" Premium Theme)
- **Icons**: Lucide React
- **Animation**: Framer Motion
- **HTTP Client**: Axios
- **Routing**: React Router v7

---

## 🗄 Arsitektur & Skema Database

Sistem menggunakan database relasional (MySQL) dengan skema utama sebagai berikut:

### 1. `users`
Tabel pengguna aplikasi.
- `id`: Primary Key
- `name`, `email`, `password`: Kredensial standar
- `role`: `enum('admin', 'user')` (Hak akses)

### 2. `surats` (Data Surat)
Informasi meta tentang surat.
- `id`: PK
- `nomor`: Nomor urut surat (1-114)
- `nama_arab`, `nama_latin`: Nama surat
- `jumlah_ayat`: Total ayat
- `tempat_turun`: Mekah/Madinah
- `arti`, `deskripsi`: Penjelasan surat

### 3. `ayats` (Data Ayat)
Isi teks Al-Qur'an.
- `id`: PK
- `surat_id`: FK ke `surats`
- `nomor_ayat`: Nomor ayat dalam surat
- `teks_arab`: Teks Utsmani
- `teks_latin`: Transliterasi
- `teks_terjemah`: Terjemahan Kemenag

### 4. `doas` (Data Doa)
- `id`: PK
- `title`: Judul Doa
- `category`: Kategori (Harian, Dzikir, dll)
- `arabic_text`, `latin_text`, `translation_id`: Konten doa

### 5. `prayer_times` & `user_preferences`
- Menyimpan cache jadwal shalat dan pengaturan preferensi user (tema, ukuran font, dll).

---

## 🚀 Alur Proses: Development ke Production

Berikut adalah alur kerja (workflow) dari tahap pengembangan hingga siap digunakan (deploy):

### Tahap 1: Development (Lokal)
Pada tahap ini, aplikasi dijalankan dalam mode "Hot Reload" untuk pengembangan cepat.

1.  **Backend**: Dijalankan menggunakan `php artisan serve`. API terekspos di `http://localhost:8000`.
2.  **Frontend**: Dijalankan menggunakan `npm run dev`. Vite melayani file aset secara instan di `http://localhost:5173`.
3.  **Database**: Menggunakan MySQL lokal (via Laragon/XAMPP).

### Tahap 2: Staging / Testing
Memastikan aplikasi berjalan tanpa error sebelum live.
1.  Jalankan `php artisan test` untuk memastikan logika backend benar.
2.  Jalankan `npm run lint` untuk memeriksa kode JavaScript.

### Tahap 3: Production (Siap Pakai)
Tahap deployment ke server nyata (Hosting/VPS).

#### Backend Production:
1.  **Environment**: Ubah `.env` menjadi `APP_ENV=production` dan `APP_DEBUG=false`.
2.  **Optimasi**:
    ```bash
    composer install --optimize-autoloader --no-dev
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
    ```
3.  **Migration**: `php artisan migrate --force`

#### Frontend Production:
1.  **Build**: Frontend React **dikompilasi** menjadi file statis (HTML, CSS, JS) yang sangat ringan.
    ```bash
    cd frontend
    npm run build
    ```
    *Hasil build akan muncul di folder `frontend/dist`.*
2.  **Serving**: File dalam folder `dist` ini kemudian disajikan oleh Web Server (Nginx/Apache) atau di-upload ke hosting statis (Vercel/Netlify), atau disajikan langsung oleh Laravel.

---

## 💻 Instalasi & Penggunaan (Lokal)

### Prasyarat
- PHP 8.2+
- Composer
- Node.js & NPM
- MySQL

### Lengkah-langkah
1.  **Clone Repository**
    ```bash
    git clone https://github.com/username/alquran-id.git
    cd alquran-id
    ```

2.  **Setup Backend**
    ```bash
    cd backend
    composer install
    cp .env.example .env
    # Konfigurasi database di .env
    php artisan key:generate
    php artisan migrate --seed # Mengisi data awal
    php artisan serve
    ```

3.  **Setup Frontend**
    ```bash
    cd ../frontend
    npm install
    npm run dev
    ```

4.  **Akses Aplikasi**
    Buka `http://localhost:5173` (atau port yang ditampilkan terminal) di browser.

### Login Admin Default
(Jika seeder dijalankan)
- **Email**: `admin@alquran.id`
- **Password**: `password`

---
*Dibuat dengan ❤️ oleh Tim Pengembang Al-Qur'an ID*
