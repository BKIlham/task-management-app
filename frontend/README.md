# Frontend - Task Management System

Ini adalah antarmuka pengguna (UI) untuk aplikasi Task Management. Dibangun sebagai *Single Page Application* (SPA) menggunakan React.js dan di-styling dengan TailwindCSS.

## 🛠️ Teknologi & Library

-   **Framework**: React.js
-   **Build Tool**: Vite
-   **Styling**: TailwindCSS
-   **HTTP Client**: Axios (untuk berinteraksi dengan backend API)
-   **Routing**: `react-router-dom`

## ✨ Halaman & Fitur

-   **/login**: Halaman untuk pengguna masuk.
-   **/register**: Halaman untuk pendaftaran pengguna baru.
-   **/** (Dashboard): Halaman utama setelah login, menampilkan daftar tugas pengguna.
-   **CRUD Modals**: Form untuk menambah dan mengedit tugas ditampilkan dalam bentuk modal.
-   **Filter & Sort**: Kontrol UI untuk memfilter dan mengurutkan daftar tugas.
-   **Responsif**: Tampilan dibuat responsif untuk berbagai ukuran layar.

## 🚀 Panduan Menjalankan Aplikasi

1.  **Prasyarat**: Pastikan server **backend** sudah berjalan di `http://localhost:5000`.

2.  **Instalasi**:
    Dari dalam folder /frontend
    npm install


3.  **Menjalankan Aplikasi**:

    npm run dev

    Aplikasi akan tersedia dan bisa diakses melalui browser di `http://localhost:5173` (atau port lain yang disarankan oleh Vite di terminal).

## 🔗 Koneksi ke API

Aplikasi frontend ini dikonfigurasi untuk berkomunikasi dengan backend API yang berjalan di `http://localhost:5000`. Konfigurasi ini diatur menggunakan *instance* Axios untuk menangani *credentials* (cookies) secara otomatis.