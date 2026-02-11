import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import { User, Lock, Shield, UserPlus, ArrowRight } from "lucide-react";

export default function Register() {
  const [form, setForm] = useState({ username: "", password: "", role: "peminjam" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password || !form.role) return alert("Isi semua field");

    setLoading(true);
    try {
      await API.post("/api/register", form);
      alert("Registrasi berhasil! Silakan login.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Register gagal");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor (Konsisten dengan Login) */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-50 rounded-full blur-[120px] opacity-60"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-100 rounded-full blur-[120px] opacity-60"></div>

      <div className="max-w-md w-full z-10">
        {/* Icon Container */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-200 animate-pulse-slow">
            <UserPlus className="text-white" size={32} />
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-[32px] shadow-2xl shadow-slate-200/60 border border-white p-8 lg:p-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Buat Akun</h1>
            <p className="text-slate-500 mt-2 font-medium">Daftar untuk mulai meminjam alat</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Input Username */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Username</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  <User size={18} />
                </div>
                <input
                  name="username"
                  type="text"
                  value={form.username}
                  onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                  placeholder="Username baru"
                  required
                />
              </div>
            </div>

            {/* Input Password */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
                  placeholder="Minimal 6 karakter"
                  required
                />
              </div>
            </div>

            {/* Select Role */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Daftar Sebagai</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                  <Shield size={18} />
                </div>
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all appearance-none"
                >
                  <option value="peminjam">Peminjam (Siswa/Mahasiswa)</option>
                  <option value="petugas">Petugas Lab</option>
                  <option value="admin">Administrator</option>
                </select>
                {/* Custom Arrow for Select */}
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              disabled={loading}
              className={`w-full group mt-4 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold transition-all shadow-lg active:scale-[0.98] ${
                loading 
                ? "bg-slate-400 cursor-not-allowed text-white" 
                : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-100"
              }`}
            >
              {loading ? "Mendaftarkan..." : "Buat Akun Sekarang"}
              {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          {/* Footer Card */}
          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm font-medium">
              Sudah punya akun?{" "}
              <Link to="/login" className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors">
                Masuk di sini
              </Link>
            </p>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-8">
          <Link to="/" className="text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors">
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}