// ================== IMPORT ==================
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const initDB = require("./db");
const { authJWT, roleCheck } = require("./authMiddleware");

// ================== APP INIT ==================
const app = express();
app.use(cors());
app.use(express.json());

let db;

// ================== HELPER LOG ==================
const createLog = async (userId, aksi, rincian) => {
  try {
    await db.execute(
      "INSERT INTO logs (user_id, aksi, rincian) VALUES (?, ?, ?)",
      [userId, aksi, rincian]
    );
  } catch (err) {
    console.error("Gagal membuat log:", err.message);
  }
};

// ================== ROUTES ==================

// --- AUTH ---
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await db.execute("SELECT * FROM users WHERE username=?", [username]);
    if (rows.length === 0) return res.status(404).json({ msg: "User tidak ditemukan" });

    const match = await bcrypt.compare(password, rows[0].password);
    if (!match) return res.status(401).json({ msg: "Password salah" });

    const token = jwt.sign({ id: rows[0].id, role: rows[0].role }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token, role: rows[0].role });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

app.post("/api/register", async (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password) return res.status(400).json({ msg: "Lengkapi data" });

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const userRole = role || "peminjam";
    await db.execute("INSERT INTO users (username, password, role) VALUES (?, ?, ?)", [username, hashedPassword, userRole]);
    res.json({ msg: "Register berhasil" });
  } catch (err) {
    res.status(500).json({ msg: "Username sudah ada / Server error" });
  }
});

// --- CRUD USERS ---
app.get("/api/users", authJWT, roleCheck(["admin"]), async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT id, username, role, created_at FROM users WHERE role != 'admin'");
    res.json(rows);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

app.post("/api/users", authJWT, roleCheck(["admin"]), async (req, res) => {
  const { username, password, role } = req.body;
  try {
    const hash = await bcrypt.hash(password, 10);
    await db.execute("INSERT INTO users (username, password, role) VALUES (?, ?, ?)", [username, hash, role]);
    res.json({ msg: "User dibuat" });
  } catch (e) { res.status(500).json({ msg: e.message }) }
});

app.delete("/api/users/:id", authJWT, roleCheck(["admin"]), async (req, res) => {
  try {
    await db.execute("DELETE FROM users WHERE id=?", [req.params.id]);
    res.json({ msg: "User dihapus" });
  } catch (e) { res.status(500).json({ msg: e.message }) }
});

// --- CRUD KATEGORI ---
app.get("/api/kategori", authJWT, async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM kategori ORDER BY id ASC");
    res.json(rows);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

app.post("/api/kategori", authJWT, roleCheck(["admin"]), async (req, res) => {
  try {
    await db.execute("INSERT INTO kategori (nama) VALUES (?)", [req.body.nama]);
    res.json({ msg: "Kategori ditambahkan" });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

app.delete("/api/kategori/:id", authJWT, roleCheck(["admin"]), async (req, res) => {
  try {
    await db.execute("DELETE FROM kategori WHERE id=?", [req.params.id]);
    res.json({ msg: "Kategori dihapus" });
  } catch (e) { res.status(500).json({ msg: e.message }) }
});

// --- CRUD ALAT ---
app.get("/api/alat", authJWT, async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT a.*, k.nama AS kategori FROM alat a LEFT JOIN kategori k ON a.kategori_id = k.id ORDER BY a.id ASC");
    res.json(rows);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

app.post("/api/alat", authJWT, roleCheck(["admin"]), async (req, res) => {
  const { nama_alat, jumlah, kategori_id } = req.body;
  try {
    await db.execute("INSERT INTO alat (nama_alat, jumlah, kategori_id) VALUES (?, ?, ?)", [nama_alat, jumlah, kategori_id]);
    await createLog(req.user.id, "TAMBAH_ALAT", `Menambah alat: ${nama_alat}`);
    res.json({ msg: "Alat berhasil ditambahkan" });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

app.put("/api/alat/:id", authJWT, roleCheck(["admin"]), async (req, res) => {
  const { nama_alat, jumlah, kategori_id } = req.body;
  try {
    await db.execute("UPDATE alat SET nama_alat=?, jumlah=?, kategori_id=? WHERE id=?", [nama_alat, jumlah, kategori_id, req.params.id]);
    res.json({ msg: "Alat diupdate" });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

app.delete("/api/alat/:id", authJWT, roleCheck(["admin"]), async (req, res) => {
  try {
    const [alat] = await db.execute("SELECT nama_alat FROM alat WHERE id=?", [req.params.id]);
    await db.execute("DELETE FROM alat WHERE id=?", [req.params.id]);
    await createLog(req.user.id, "HAPUS_ALAT", `Menghapus alat: ${alat[0]?.nama_alat}`);
    res.json({ msg: "Alat berhasil dihapus" });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// --- CRUD PEMINJAMAN ---
app.get("/api/peminjaman", authJWT, async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;
    let query = `
      SELECT p.*, u.username, a.nama_alat,
      DATE_FORMAT(p.tanggal_pinjam, '%Y-%m-%d') as tanggal_pinjam,
      DATE_FORMAT(p.tanggal_kembali, '%Y-%m-%d') as tanggal_kembali
      FROM peminjaman p
      JOIN users u ON p.user_id = u.id
      JOIN alat a ON p.alat_id = a.id
    `;
    if (userRole !== "admin" && userRole !== "petugas") {
      query += " WHERE p.user_id = ?";
    }
    query += " ORDER BY p.id DESC";
    const [rows] = await db.execute(query, userRole !== "admin" && userRole !== "petugas" ? [userId] : []);
    
    const formattedData = rows.map(row => ({
      ...row,
      User: { username: row.username },
      Alat: { nama_alat: row.nama_alat }
    }));
    res.json(formattedData);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

app.post("/api/peminjaman", authJWT, async (req, res) => {
  const { alat_id, jumlah } = req.body;
  const user_id = req.user.id;
  const tgl = new Date().toISOString().split('T')[0];
  try {
    const [alat] = await db.execute("SELECT * FROM alat WHERE id = ?", [alat_id]);
    if (alat.length === 0) return res.status(404).json({ msg: "Alat tidak ditemukan" });
    if (alat[0].jumlah < jumlah) return res.status(400).json({ msg: "Stok kurang" });

    // Status awal adalah 'pending'
    await db.execute("INSERT INTO peminjaman (user_id, alat_id, jumlah, tanggal_pinjam, status) VALUES (?, ?, ?, ?, 'pending')", 
      [user_id, alat_id, jumlah, tgl]);
    res.json({ msg: "Pengajuan berhasil dikirim" });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

app.put("/api/peminjaman/:id/approve", authJWT, roleCheck(["petugas", "admin"]), async (req, res) => {
  try {
    const [pinjam] = await db.execute("SELECT * FROM peminjaman WHERE id=?", [req.params.id]);
    if (pinjam.length === 0) return res.status(404).json({ msg: "Data tidak ditemukan" });
    
    // Kurangi stok alat hanya saat disetujui
    await db.execute("UPDATE alat SET jumlah = jumlah - ? WHERE id = ?", [pinjam[0].jumlah, pinjam[0].alat_id]);
    await db.execute("UPDATE peminjaman SET status = 'dipinjam' WHERE id = ?", [req.params.id]);
    
    await createLog(req.user.id, "APPROVE_PINJAM", `Menyetujui pinjaman ID ${req.params.id}`);
    res.json({ msg: "Peminjaman disetujui" });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

app.put("/api/peminjaman/:id/reject", authJWT, roleCheck(["petugas", "admin"]), async (req, res) => {
  try {
    await db.execute("UPDATE peminjaman SET status = 'ditolak' WHERE id = ?", [req.params.id]);
    await createLog(req.user.id, "REJECT_PINJAM", `Menolak pinjaman ID ${req.params.id}`);
    res.json({ msg: "Peminjaman ditolak" });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

app.put("/api/peminjaman/:id/kembali", authJWT, async (req, res) => {
  const tgl = new Date().toISOString().split('T')[0];
  try {
    const [pinjam] = await db.execute("SELECT * FROM peminjaman WHERE id=?", [req.params.id]);
    if (pinjam.length === 0) return res.status(404).json({ msg: "Data tidak ada" });
    if (pinjam[0].status !== 'dipinjam') return res.status(400).json({ msg: "Status harus dipinjam" });

    await db.execute("UPDATE alat SET jumlah = jumlah + ? WHERE id = ?", [pinjam[0].jumlah, pinjam[0].alat_id]);
    await db.execute("UPDATE peminjaman SET status = 'dikembalikan', tanggal_kembali = ? WHERE id = ?", [tgl, req.params.id]);
    await createLog(req.user.id, "KEMBALI", `Mengembalikan alat ID ${pinjam[0].alat_id}`);
    res.json({ msg: "Berhasil dikembalikan" });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// --- ROUTE LOGS ---
app.get("/api/logs", authJWT, roleCheck(["admin"]), async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT l.*, u.username FROM logs l LEFT JOIN users u ON l.user_id = u.id ORDER BY l.created_at DESC");
    res.json(rows);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// ================== START SERVER ==================
(async () => {
  try {
    db = await initDB();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server jalan di port ${PORT}`));
  } catch (err) { console.error("❌ Gagal connect DB:", err.message); }
})();