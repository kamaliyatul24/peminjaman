const express = require("express");
const router = express.Router();
const { getUsers, createUser, updateUser, deleteUser } = require("../controllers/userController");
const { authJWT, allowRole } = require("../middleware/authMiddleware");

// Semua route hanya bisa diakses admin
router.use(authJWT);
router.use(allowRole("admin"));

router.get("/users", getUsers);
router.post("/users", createUser);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

module.exports = router;
