import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import { Lock, User, ArrowRight, LayoutDashboard } from "lucide-react";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) return alert("Isi semua field!");

    setLoading(true);
    try {
      const res = await API.post("/api/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // Feedback visual sedikit sebelum pindah halaman
      setTimeout(() => {
        switch (res.data.role) {
          case "admin":
            navigate("/dashboard/admin");
            break;
          case "petugas":
            navigate("/dashboard/petugas");
            break;
          default:
            navigate("/dashboard/peminjam");
        }
      }, 500);
    } catch (err) {
      alert(err.response?.data?.msg || "Login gagal");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Efek Background Glow (Sama dengan Home) */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-100 rounded-full blur-[120px] opacity-60"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-50 rounded-full blur-[120px] opacity-60"></div>

      <div className="max-w-md w-full z-10">
        {/* Logo / Icon Atas */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center shadow-xl shadow-slate-200">
            <LayoutDashboard className="text-white" size={32} />
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-[32px] shadow-2xl shadow-slate-200/60 border border-white p-8 lg:p-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Selamat Datang</h1>
            <p className="text-slate-500 mt-2 font-medium">Silakan masuk untuk melanjutkan</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Input Username */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Username</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  <User size={20} />
                </div>
                <input
                  name="username"
                  type="text"
                  value={form.username}
                  onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                  placeholder="Masukkan username"
                  required
                />
              </div>
            </div>

            {/* Input Password */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  <Lock size={20} />
                </div>
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Tombol Login */}
            <button
              disabled={loading}
              className={`w-full group flex items-center justify-center gap-2 py-4 rounded-2xl font-bold transition-all shadow-lg active:scale-[0.98] ${
                loading 
                ? "bg-slate-400 cursor-not-allowed text-white" 
                : "bg-slate-900 hover:bg-slate-800 text-white shadow-slate-200"
              }`}
            >
              {loading ? "Memproses..." : "Masuk ke Akun"}
              {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          {/* Footer Card */}
          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm">
              Belum punya akun?{" "}
              <Link to="/register" className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors">
                REGISTER
              </Link>
            </p>
          </div>
        </div>

        {/* Tombol Kembali ke Home */}
        <div className="text-center mt-8">
          <Link to="/" className="text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors">
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}