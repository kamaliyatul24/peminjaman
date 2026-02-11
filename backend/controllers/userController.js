const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const secret = "ayoosekolah"; // ganti dengan env di production

// GET semua user berdasarkan role
exports.getUsers = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT id, username, role, created_at FROM users WHERE role IN ('petugas','peminjam')");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE user baru
exports.createUser = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    if (!username || !password || !role) return res.status(400).json({ error: "Data tidak lengkap" });

    const hashedPassword = await bcrypt.hash(password, 10);
    await db.execute("INSERT INTO users (username, password, role) VALUES (?, ?, ?)", [username, hashedPassword, role]);
    res.json({ message: "User berhasil dibuat" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE user
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, password, role } = req.body;
    if (!username || !role) return res.status(400).json({ error: "Data tidak lengkap" });

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      await db.execute("UPDATE users SET username=?, password=?, role=? WHERE id=?", [username, hashedPassword, role, id]);
    } else {
      await db.execute("UPDATE users SET username=?, role=? WHERE id=?", [username, role, id]);
    }

    res.json({ message: "User berhasil diperbarui" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE user
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute("DELETE FROM users WHERE id=?", [id]);
    res.json({ message: "User berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
