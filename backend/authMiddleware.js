require("dotenv").config();
const jwt = require("jsonwebtoken");

const authJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Cek apakah ada header Authorization
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Akses ditolak (Belum login/Token hilang)" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // 2. VERIFIKASI TOKEN (Ini yang tadi kurang!)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 3. Simpan data user ke request biar bisa dipanggil di route berikutnya
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err) {
    console.error("JWT Error:", err.message);
    return res.status(401).json({ msg: "Token tidak valid atau kadaluarsa" });
  }
};

const roleCheck = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ msg: "Belum login" });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ msg: "Anda tidak punya akses ke halaman ini" });
    }
    next();
  };
};

module.exports = { authJWT, roleCheck };