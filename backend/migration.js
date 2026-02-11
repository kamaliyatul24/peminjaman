// ================== IMPORT ==================
require("dotenv").config();
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");

// ================== MAIN ==================
(async () => {
  let connection;

  try {
    // ===== KONEKSI AWAL (tanpa DB) =====
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    });

    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``
    );
    await connection.end();

    // ===== KONEKSI KE DB =====
    const db = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    // ===== TABLE USERS =====
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin','petugas','peminjam') NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // ===== TABLE KATEGORI =====
    await db.query(`
      CREATE TABLE IF NOT EXISTS kategori (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama VARCHAR(100) NOT NULL
      )
    `);

    // ===== TABLE ALAT =====
    await db.query(`
      CREATE TABLE IF NOT EXISTS alat (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama_alat VARCHAR(100) NOT NULL,
        jumlah INT NOT NULL DEFAULT 0,
        kategori_id INT,
        FOREIGN KEY (kategori_id) REFERENCES kategori(id)
          ON DELETE SET NULL
      )
    `);

    // ===== TABLE PEMINJAMAN =====
    await db.query(`
      CREATE TABLE IF NOT EXISTS peminjaman (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        alat_id INT NOT NULL,
        jumlah INT NOT NULL,
        status ENUM('dipinjam','dikembalikan') DEFAULT 'dipinjam',
        tanggal_pinjam DATE,
        tanggal_kembali DATE,
        FOREIGN KEY (user_id) REFERENCES users(id)
          ON DELETE CASCADE,
        FOREIGN KEY (alat_id) REFERENCES alat(id)
          ON DELETE CASCADE
      )
    `);
    // Tambahkan ini di dalam db.js kamu, di bawah tabel peminjaman
await db.query(`
  CREATE TABLE IF NOT EXISTS logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    aksi VARCHAR(255) NOT NULL,
    rincian TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
  )
`);

    // ===== ADMIN DEFAULT =====
    const [[admin]] = await db.query(
      "SELECT id FROM users WHERE role='admin'"
    );

    if (!admin) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await db.query(
        "INSERT INTO users (username, password, role) VALUES (?, ?, 'admin')",
        ["admin", hashedPassword]
      );
      console.log("✅ Admin default dibuat (admin / admin123)");
    }

    console.log("🚀 Migration selesai dengan sukses");
    process.exit(0);
  } catch (err) {
    console.error("❌ Migration gagal:", err.message);
    process.exit(1);
  }
})();
