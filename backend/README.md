## Backend API - Task Management System

Ini adalah server API untuk aplikasi Task Management. Dibuat menggunakan Node.js, Express.js, dan Sequelize sebagai ORM untuk berinteraksi dengan database MySQL.

## 🛠️ Teknologi

-   **Framework**: Express.js
-   **Database**: MySQL
-   **ORM**: Sequelize
-   **Autentikasi**: JSON Web Token (JWT) + Cookie-based Refresh Token
-   **Library Utama**: `bcryptjs` untuk hashing password, `jsonwebtoken` untuk JWT, `cookie-parser`, `cors`.

## 🚀 Panduan Menjalankan Server

1.  **Prasyarat**: Pastikan Anda sudah membuat database `nexa_test` dan mengimpor file `db.sql` dari root proyek.

2.  **Instalasi**:

    npm install


3.  **Konfigurasi Environment**:
    -   Salin file `.env.example` menjadi `.env`.
    -   Buka file `.env` dan sesuaikan nilainya dengan konfigurasi lokal Anda.

    PORT=5000
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=
    DB_NAME=nexa_test
    ACCESS_TOKEN_SECRET=ganti_dengan_secret_acak_yang_panjang
    REFRESH_TOKEN_SECRET=ganti_dengan_secret_acak_yang_berbeda


4.  **Menjalankan Server**:
    -   Untuk mode development (dengan Nodemon):
 
        npm run dev

    -   Untuk mode production:

        npm start

    Server akan aktif di `http://localhost:5000`.

## Endpoints API

Berikut adalah daftar endpoint yang tersedia:

### Authentication

| Method   | Endpoint             | Deskripsi                                 | Auth?  |
| :------- | :------------------- | :---------------------------------------- | :----- |
| `POST`   | `/register` | Mendaftarkan pengguna baru.               | ❌     |
| `POST`   | `/login`    | Login pengguna dan mendapatkan token.     | ❌     |
| `GET`    | `/token`    | Mendapatkan Access Token baru (Refresh).  | ❌     |
| `DELETE` | `/logout`   | Logout pengguna dan menghapus token.      | ❌     |

### Tasks

| Method   | Endpoint          | Deskripsi                                                              | Auth?  |
| :------- | :---------------- | :--------------------------------------------------------------------- | :----- |
| `GET`    | `/tasks`      | Mendapatkan semua task milik pengguna yang login.                      | ✅     |
| `POST`   | `/tasks`      | Membuat task baru.                                                     | ✅     |
| `PUT`    | `/tasks/:id`  | Memperbarui task berdasarkan ID.                                       | ✅     |
| `DELETE` | `/tasks/:id`  | Menghapus task berdasarkan ID.                                         | ✅     |

**Query Params untuk `GET /tasks`:**
-   `status`: Filter berdasarkan status (`/tasks?status=In Progress`).
-   `sortOrder`: Urutkan berdasarkan deadline (`ASC` atau `DESC`. Default: `ASC`) `/tasks?sortOrder=DESC`.