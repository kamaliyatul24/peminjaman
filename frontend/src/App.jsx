import { Routes, Route } from "react-router-dom";

// ===== PUBLIC PAGES =====
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Unauthorized from "./pages/Unauthorized";

// ===== ADMIN PAGES =====
import AdminDashboard from "./pages/AdminDashboard";
import AdminAlat from "./pages/AdminAlat";
import AdminKategori from "./pages/AdminKategori";
import AdminManageUsers from "./pages/AdminManageUsers";
import AdminPeminjaman from "./pages/AdminPeminjaman";
import LogAktivitas from "./pages/LogAktivitas";

// ===== PETUGAS & PEMINJAM =====
import PetugasDashboard from "./pages/PetugasDashboard";
import PeminjamDashboard from "./pages/PeminjamDashboard";

// ===== ROUTE GUARD =====
import RoleProtectedRoute from "./routes/RoleProtectedRoute";

function App() {
  return (
    <Routes>
      {/* ===== PUBLIC ROUTES ===== */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ===== ADMIN ROUTES ===== */}
      <Route
        path="/dashboard/admin"
        element={
          <RoleProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/dashboard/admin/alat"
        element={
          <RoleProtectedRoute allowedRole="admin">
            <AdminAlat />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/dashboard/admin/kategori"
        element={
          <RoleProtectedRoute allowedRole="admin">
            <AdminKategori />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/dashboard/admin/users"
        element={
          <RoleProtectedRoute allowedRole="admin">
            <AdminManageUsers />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/dashboard/admin/peminjaman"
        element={
          <RoleProtectedRoute allowedRole="admin">
            <AdminPeminjaman />
          </RoleProtectedRoute>
        }
      />

      {/* ===== PETUGAS ROUTES ===== */}
      <Route
        path="/dashboard/petugas"
        element={
          <RoleProtectedRoute allowedRole="petugas">
            <PetugasDashboard />
          </RoleProtectedRoute>
        }
      />

      {/* ===== PEMINJAM ROUTES ===== */}
      <Route
        path="/dashboard/peminjam"
        element={
          <RoleProtectedRoute allowedRole="peminjam">
            <PeminjamDashboard />
          </RoleProtectedRoute>
        }
      />

<Route
        path="/dashboard/admin/logs"
        element={
          <RoleProtectedRoute allowedRole="admin">
            <LogAktivitas />
          </RoleProtectedRoute>
        }
      />

      {/* ===== FALLBACK ===== */}
      <Route path="/unauthorized" element={<Unauthorized />} />
    </Routes>
  );
}

export default App;
