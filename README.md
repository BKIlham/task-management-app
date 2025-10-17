## Task Management System - Fullstack Developer Test

Ini adalah proyek aplikasi **Task Management System** yang dibuat sebagai bagian dari tes rekrutmen untuk posisi Fullstack Developer. Aplikasi ini memungkinkan pengguna untuk mendaftar, login, dan mengelola tugas-tugas harian mereka melalui antarmuka yang bersih dan fungsional.


## ✨ Fitur Utama

-   **Autentikasi Pengguna**: Sistem registrasi dan login yang aman menggunakan **JWT (JSON Web Token)**.
-   **Manajemen Tugas (CRUD)**: Pengguna dapat membuat, membaca, memperbarui, dan menghapus tugas mereka sendiri.
-   **Keamanan**: Endpoint API dilindungi dan hanya dapat diakses oleh pengguna yang telah login. Pengguna tidak dapat melihat atau mengubah tugas milik pengguna lain.
-   **Filter & Sorting**: Pengguna dapat memfilter tugas berdasarkan status (`To Do`, `In Progress`, `Done`) dan mengurutkannya berdasarkan tanggal deadline.
-   **Refresh Token**: Implementasi refresh token yang disimpan dalam HTTP-Only cookie untuk keamanan sesi yang lebih baik.

## 🛠️ Teknologi yang Digunakan

| Komponen      | Teknologi                                                                          |
| :-------------| :--------------------------------------------------------------------------------- |
| **Backend**   | Node.js, Express.js, Sequelize (ORM), MySQL                                        |
| **Frontend**  | React.js, Vite, TailwindCSS, Axios                                                 |
| **Database**  | MySQL                                                                              |
| **Auth**      | JWT (Access Token & Refresh Token), bcryptjs                                       |
| **Dev Tools** | Nodemon, ESLint                                                                    |

## 🚀 Panduan Instalasi & Menjalankan Proyek

Proyek ini terdiri dari dua bagian: `backend` dan `frontend`.

# A. Database Setup

1.  Pastikan Anda memiliki server **MySQL** yang berjalan.
2.  Buat database baru dengan nama `nexa_test`.
3.  Impor file `db.sql` yang ada di root proyek ke dalam database `nexa_test` yang baru saja Anda buat. Ini akan membuat tabel `users` dan `tasks` beserta beberapa data contoh.

# B. Backend Setup

Masuk ke direktori backend
cd backend

Install semua dependency
npm install

Salin file .env.example menjadi .env
cp .env.example .env

# C. Buka file .env dan isi semua variabel yang dibutuhkan sesuai dengan konfigurasi lokal Anda:

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=nexa_test
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

# D. Jalankan server backend:

Menjalankan dalam mode development dengan auto-reload
npm run dev
Server akan berjalan di http://localhost:5000.


## 👤 Akun Demo untuk Login
Anda dapat menggunakan akun berikut untuk login dan menguji fungsionalitas aplikasi:

Username: Bintang308

Password: Bintang321

## 📂 Struktur Proyek
task-management/
├── backend/            # Express.js API
├── frontend/           # React.js UI
├── screenshots/        # Screenshot aplikasi
├── .gitignore
├── db.sql              # Dump file database MySQL
├── postman_collection.json # Dokumentasi API Postman
└── README.md           # Readme utama ini