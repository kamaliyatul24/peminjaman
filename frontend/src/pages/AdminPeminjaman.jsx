import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 
import Navbar from "../components/Navbar";
import { 
  Plus, 
  Edit3, 
  Trash2, 
  RotateCcw, 
  User, 
  Calendar, 
  Info,
  X,
  ArrowLeft, // Icon untuk tombol kembali
  CheckCircle
} from "lucide-react";

export default function AdminPeminjaman() {
  const [peminjaman, setPeminjaman] = useState([]);
  const [alat, setAlat] = useState([]);
  const [form, setForm] = useState({ alat_id: "", jumlah: 1 });
  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const token = localStorage.getItem("token");
  const navigate = useNavigate(); 

  const fetchPeminjaman = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/peminjaman", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPeminjaman(res.data);
    } catch (err) { console.error("Gagal fetch peminjaman:", err); }
  };

  const fetchAlat = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/alat", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAlat(res.data);
    } catch (err) { console.error("Gagal fetch alat:", err); }
  };

  useEffect(() => {
    if (token) { fetchPeminjaman(); fetchAlat(); }
  }, [token]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleEditClick = (p) => {
    setIsEdit(true);
    setSelectedId(p.id);
    setForm({ alat_id: p.alat_id || "", jumlah: p.jumlah });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setIsEdit(false);
    setSelectedId(null);
    setForm({ alat_id: "", jumlah: 1 });
  };

  const handleSubmit = async () => {
    if (!form.alat_id || form.jumlah < 1) return alert("Pilih alat dan jumlah");
    try {
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/peminjaman/${selectedId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post("http://localhost:5000/api/peminjaman", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      handleCancel();
      fetchPeminjaman();
      fetchAlat();
    } catch (err) { alert(err.response?.data?.msg || "Terjadi kesalahan"); }
  };

  const handleKembali = async (id) => {
    if (!window.confirm("Konfirmasi pengembalian?")) return;
    try {
      await axios.put(`http://localhost:5000/api/peminjaman/${id}/kembali`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPeminjaman();
      fetchAlat();
    } catch (err) { alert("Gagal memproses"); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Hapus data ini?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/peminjaman/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPeminjaman();
    } catch (err) { alert("Gagal menghapus"); }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      <main className="max-w-7xl mx-auto p-6 lg:p-10">
        
        {/* HEADER SECTION DENGAN TOMBOL KEMBALI */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            {/* Tombol Kembali Estetik */}
            <button 
              onClick={() => navigate("/admin-dashboard")} 
              className="mt-1 group flex items-center justify-center w-11 h-11 bg-white border border-slate-200 rounded-2xl shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-90"
              title="Kembali ke Dashboard"
            >
              <ArrowLeft size={22} className="text-slate-600 group-hover:-translate-x-1 transition-transform" />
            </button>

            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Kelola Peminjaman</h1>
              <p className="text-slate-500 mt-1 font-medium">Monitoring dan manipulasi data sirkulasi alat.</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
            <span className="text-sm font-bold text-slate-700">Total: {peminjaman.length} Transaksi</span>
          </div>
        </header>

        {/* FORM SECTION */}
        <div className={`relative overflow-hidden mb-12 p-8 rounded-[32px] border transition-all ${
          isEdit 
          ? "bg-indigo-50/50 border-indigo-200 shadow-indigo-100 shadow-xl" 
          : "bg-white border-slate-200 shadow-sm"
        }`}>
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-2 rounded-xl ${isEdit ? "bg-indigo-600 text-white" : "bg-slate-900 text-white"}`}>
              {isEdit ? <Edit3 size={20}/> : <Plus size={20}/>}
            </div>
            <h2 className="text-xl font-bold text-slate-800">
              {isEdit ? "Mode Edit Peminjaman" : "Catat Peminjaman Baru"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Pilih Alat</label>
              <select
                name="alat_id"
                value={form.alat_id}
                onChange={handleChange}
                className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium text-slate-700 appearance-none"
              >
                <option value="">-- Cari Alat --</option>
                {alat.map((a) => (
                  <option key={a.id} value={a.id}>{a.nama_alat} (Stok: {a.jumlah})</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Jumlah Unit</label>
              <input
                type="number"
                name="jumlah"
                value={form.jumlah}
                min={1}
                onChange={handleChange}
                className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-bold"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleSubmit}
                className={`flex-1 py-4 rounded-2xl font-bold text-white transition-all shadow-lg active:scale-95 ${
                  isEdit ? "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200" : "bg-slate-900 hover:bg-slate-800 shadow-slate-200"
                }`}
              >
                {isEdit ? "Simpan Perubahan" : "Proses Pinjam"}
              </button>
              {isEdit && (
                <button onClick={handleCancel} className="p-4 bg-white text-red-500 border border-red-100 rounded-2xl hover:bg-red-50 transition-colors">
                  <X size={24} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* DATA TABLE SECTION */}
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Peminjam</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Detail Alat</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Waktu</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Status</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Manajemen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {peminjaman.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 group-hover:bg-white transition-colors">
                          <User size={18} />
                        </div>
                        <span className="font-bold text-slate-700">{p.username || "Anonim"}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-slate-900 font-bold">{p.nama_alat}</span>
                        <span className="text-xs text-slate-400 font-medium">Jumlah: {p.jumlah} Unit</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                          <Calendar size={12} className="text-indigo-500" /> {p.tanggal_pinjam}
                        </div>
                        {p.tanggal_kembali && (
                          <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-medium">
                            <CheckCircle size={12} /> {p.tanggal_kembali}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${
                        p.status === "dipinjam" ? "bg-amber-50 text-amber-600 border-amber-100" : "bg-emerald-50 text-emerald-600 border-emerald-100"
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                        {p.status === "dipinjam" && (
                          <>
                            <button onClick={() => handleKembali(p.id)} title="Kembalikan" className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors">
                              <RotateCcw size={18} />
                            </button>
                            <button onClick={() => handleEditClick(p)} title="Edit" className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors">
                              <Edit3 size={18} />
                            </button>
                          </>
                        )}
                        <button onClick={() => handleDelete(p.id)} title="Hapus" className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                          <Trash2 size={18} />
                        </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}