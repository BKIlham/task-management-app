-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 17 Okt 2025 pada 05.37
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `nexa_test`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `tasks`
--

CREATE TABLE `tasks` (
  `task_id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `status` enum('To Do','In Progress','Done') DEFAULT 'To Do',
  `deadline` datetime DEFAULT NULL,
  `created_by` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `tasks`
--

INSERT INTO `tasks` (`task_id`, `user_id`, `title`, `description`, `status`, `deadline`, `created_by`, `createdAt`, `updatedAt`) VALUES
(2, 1, 'Selesaikan Backend API', 'Implementasi filter dan sorting untuk endpoint getTasks.', 'In Progress', '2025-10-28 00:00:00', 'Bintang Kus', '2025-10-17 02:16:05', '2025-10-17 03:01:27'),
(3, 1, 'Selesaikan Frontend', 'Buat 3 Halaman: Dashboard, Login, Register', 'To Do', '2025-10-25 00:00:00', 'Bintang Kus', '2025-10-17 02:27:01', '2025-10-17 02:59:52');

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `refresh_token` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`user_id`, `name`, `username`, `password`, `createdAt`, `updatedAt`, `refresh_token`) VALUES
(1, 'Bintang Kus', 'Bintang308', '$2b$10$hkLfyIjrVDbxlYxXUu22tOGjPQOjuAWZw5fh2D/vVnWcg9xnehuS.', '2025-10-16 11:24:03', '2025-10-17 02:58:52', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsIm5hbWUiOiJCaW50YW5nIEt1cyIsInVzZXJuYW1lIjoiQmludGFuZzMwOCIsImlhdCI6MTc2MDY2OTkzMiwiZXhwIjoxNzYwNzU2MzMyfQ.ir1SEGR7WXBVwbCcMN9tLlzL2P2nCDEcTonwJ6BWEog'),
(2, 'Bintang Kus', 'Bintang307', '$2b$10$l7e8JwoPL3u4bLPhLIh1CeK1XLZcNFGEFu9DaqUbi361k6oSD893m', '2025-10-16 23:51:30', '2025-10-16 23:51:30', NULL),
(3, 'Bintang1', 'Bintang1', '$2b$10$sdPwcHp1KEs8c6NAtQRn2utO3a14QQ6EothXLhoJQSH.mehyfUVha', '2025-10-17 00:00:45', '2025-10-17 02:58:44', NULL),
(4, 'Bin', 'Bin', '$2b$10$/J4Pgb8XGu52LCmmJJeG3e5QH5oXaMzgRxobkB7wVkfw2Simwk612', '2025-10-17 02:45:37', '2025-10-17 02:58:35', NULL);

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `tasks`
--
ALTER TABLE `tasks`
  ADD PRIMARY KEY (`task_id`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `tasks`
--
ALTER TABLE `tasks`
  MODIFY `task_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
