// db.js
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");

async function initDB() {
  const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  await db.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
  await db.query(`USE \`${process.env.DB_NAME}\``);

  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(50) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      role ENUM('admin','petugas','peminjam') NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS kategori (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nama VARCHAR(100) NOT NULL
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS alat (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nama_alat VARCHAR(100) NOT NULL,
      jumlah INT NOT NULL,
      kategori_id INT,
      FOREIGN KEY (kategori_id) REFERENCES kategori(id) ON DELETE SET NULL
    )
  `);

  // buat admin default
  const [rows] = await db.execute("SELECT id FROM users WHERE role='admin'");
  if (rows.length === 0) {
    const hashed = await bcrypt.hash("admin123", 10);
    await db.execute("INSERT INTO users (username, password, role) VALUES (?, ?, 'admin')", ["admin", hashed]);
    console.log("✅ Admin default dibuat: admin/admin123");
  }

  console.log("✅ Database siap");
  return db;
}

module.exports = initDB;
