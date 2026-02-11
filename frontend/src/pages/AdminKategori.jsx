import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import Navbar from "../components/Navbar";
import { 
  Tag, 
  Plus, 
  Edit3, 
  Trash2, 
  ArrowLeft, 
  X, 
  Save,
  Layers
} from "lucide-react";

export default function AdminKategori() {
  const [kategori, setKategori] = useState([]);
  const [form, setForm] = useState({ nama: "" });
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  const fetchKategori = async () => {
    try {
      const res = await API.get("/api/kategori");
      setKategori(res.data);
    } catch (err) {
      console.error("Fetch Error:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchKategori();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleTambah = async () => {
    if (!form.nama) return alert("Nama kategori harus diisi");
    try {
      await API.post("/api/kategori", form);
      setForm({ nama: "" });
      fetchKategori();
    } catch (err) {
      alert(err.response?.data?.msg || "Gagal menambah kategori");
    }
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/api/kategori/${editId}`, form);
      setEditId(null);
      setForm({ nama: "" });
      fetchKategori();
    } catch (err) {
      alert("Gagal update kategori");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus kategori ini?")) return;
    try {
      await API.delete(`/api/kategori/${id}`);
      fetchKategori();
    } catch (err) {
      alert("Gagal menghapus kategori");
    }
  };

  const handleEditClick = (k) => {
    setForm({ nama: k.nama });
    setEditId(k.id);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-10">
        {/* Navigation Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <button 
              onClick={() => navigate("/dashboard/admin/alat")}
              className="group flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold text-xs uppercase tracking-widest transition-colors mb-2"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Kembali ke Kelola Alat
            </button>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Kategori Inventaris</h1>
          </div>
          <div className="flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-2xl text-indigo-600 font-bold text-sm">
            <Layers size={18} />
            Total: {kategori.length} Kategori
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: FORM BOX */}
          <div className="lg:col-span-4">
            <div className={`p-8 rounded-[32px] border transition-all sticky top-10 ${
              editId ? "bg-amber-50/50 border-amber-200 shadow-xl shadow-amber-100" : "bg-white border-slate-200 shadow-sm"
            }`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2.5 rounded-xl ${editId ? "bg-amber-500" : "bg-indigo-600"} text-white shadow-lg`}>
                  {editId ? <Edit3 size={20} /> : <Plus size={20} />}
                </div>
                <h2 className="text-xl font-bold text-slate-800">
                  {editId ? "Edit Kategori" : "Kategori Baru"}
                </h2>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase ml-1">Nama Kategori</label>
                  <div className="relative">
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      name="nama"
                      value={form.nama}
                      onChange={handleChange}
                      placeholder="Misal: Elektronik"
                      className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  {!editId ? (
                    <button 
                      onClick={handleTambah} 
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-slate-100"
                    >
                      <Plus size={18} /> Tambah Kategori
                    </button>
                  ) : (
                    <>
                      <button 
                        onClick={handleUpdate} 
                        className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-amber-100"
                      >
                        <Save size={18} /> Simpan Perubahan
                      </button>
                      <button 
                        onClick={() => {setEditId(null); setForm({nama:""})}} 
                        className="w-full bg-white text-slate-400 border border-slate-200 py-3 rounded-2xl font-bold hover:bg-slate-50 transition-colors"
                      >
                        Batal
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: TABLE LIST */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">ID</th>
                    <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Nama Kategori</th>
                    <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Manajemen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {kategori.map((k) => (
                    <tr key={k.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5 text-slate-400 font-mono text-xs">#{k.id}</td>
                      <td className="px-8 py-5">
                        <span className="font-bold text-slate-700">{k.nama}</span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleEditClick(k)}
                            className="p-2 text-amber-500 hover:bg-amber-50 rounded-xl transition-colors"
                            title="Edit"
                          >
                            <Edit3 size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(k.id)}
                            className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                            title="Hapus"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {kategori.length === 0 && (
                    <tr>
                      <td colSpan={3} className="text-center py-20 text-slate-400 italic font-medium">
                        Belum ada kategori yang dibuat.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            <div className="mt-6 flex items-center gap-3 p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100">
              <div className="text-indigo-600"><Tag size={20} /></div>
              <p className="text-xs text-indigo-700 leading-relaxed font-medium">
                <strong>Tips:</strong> Kategori membantu Anda mengelompokkan alat saat proses penginputan barang baru di halaman Kelola Alat.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}