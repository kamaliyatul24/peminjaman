import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // ❌ BELUM LOGIN
    if (!token || !role) {
      navigate("/login");
      return;
    }

    // ✅ REDIRECT SESUAI ROLE
    switch (role) {
      case "admin":
        navigate("/dashboard/admin");
        break;
      case "petugas":
        navigate("/dashboard/petugas");
        break;
      default:
        navigate("/dashboard/peminjam");
    }
  }, [navigate]);

  return null;
}
