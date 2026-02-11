import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import Navbar from "../components/Navbar";
import { 
  Package, 
  Plus, 
  Edit3, 
  Trash2, 
  Settings, 
  Box, 
  Layers, 
  AlertCircle,
  X,
  Search
} from "lucide-react";

export default function AdminAlat() {
  const [alat, setAlat] = useState([]);
  const [kategoriList, setKategoriList] = useState([]);
  const [form, setForm] = useState({ nama_alat: "", kategori_id: "", jumlah: 0 });
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const [resAlat, resKat] = await Promise.all([
        API.get("/api/alat"),
        API.get("/api/kategori")
      ]);
      setAlat(resAlat.data);
      setKategoriList(resKat.data);
    } catch (err) {
      console.error("Gagal ambil data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleTambah = async () => {
    if (!form.nama_alat || !form.kategori_id) return alert("Lengkapi data!");
    try {
      await API.post("/api/alat", form);
      setForm({ nama_alat: "", kategori_id: "", jumlah: 0 });
      fetchData();
    } catch (err) {
      alert("Gagal tambah alat");
    }
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/api/alat/${editId}`, form);
      setEditId(null);
      setForm({ nama_alat: "", kategori_id: "", jumlah: 0 });
      fetchData();
    } catch (err) {
      alert("Gagal update");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Hapus alat ini dari inventaris?")) {
      await API.delete(`/api/alat/${id}`);
      fetchData();
    }
  };

  const filteredAlat = alat.filter(a => 
    a.nama_alat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-10">
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Kelola Inventaris</h1>
            <p className="text-slate-500 mt-1 font-medium">Manajemen stok alat laboratorium dan workshop.</p>
          </div>
          <button 
            onClick={() => navigate("/dashboard/admin/kategori")}
            className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all shadow-sm"
          >
            <Layers size={18} />
            Edit Kategori
          </button>
        </header>

        {/* FORM CARD */}
        <section className={`mb-12 p-8 rounded-[32px] border transition-all ${
          editId ? "bg-indigo-50/50 border-indigo-200 shadow-xl shadow-indigo-100" : "bg-white border-slate-200 shadow-sm"
        }`}>
          <div className="flex items-center gap-3 mb-8">
            <div className={`p-2.5 rounded-xl ${editId ? "bg-indigo-600" : "bg-slate-900"} text-white shadow-lg`}>
              {editId ? <Edit3 size={20} /> : <Plus size={20} />}
            </div>
            <h2 className="text-xl font-bold text-slate-800">
              {editId ? "Perbarui Data Alat" : "Daftarkan Alat Baru"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-5 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Nama Perangkat</label>
              <input 
                name="nama_alat" 
                value={form.nama_alat} 
                onChange={handleChange} 
                placeholder="Misal: Oscilloscope Digital" 
                className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium"
              />
            </div>
            
            <div className="md:col-span-3 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Kategori</label>
              <select 
                name="kategori_id" 
                value={form.kategori_id} 
                onChange={handleChange} 
                className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-bold text-slate-700 appearance-none"
              >
                <option value="">Pilih Kategori</option>
                {kategoriList.map(k => <option key={k.id} value={k.id}>{k.nama}</option>)}
              </select>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Stok</label>
              <input 
                name="jumlah" 
                type="number" 
                value={form.jumlah} 
                onChange={handleChange} 
                className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-bold"
              />
            </div>

            <div className="md:col-span-2 flex gap-2">
              {!editId ? (
                <button 
                  onClick={handleTambah} 
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-slate-100"
                >
                  Simpan
                </button>
              ) : (
                <div className="flex w-full gap-2">
                  <button onClick={handleUpdate} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-bold transition-all">
                    Update
                  </button>
                  <button onClick={() => {setEditId(null); setForm({nama_alat:"", kategori_id:"", jumlah:0})}} className="p-4 bg-white text-slate-400 border border-slate-200 rounded-2xl hover:bg-slate-50">
                    <X size={20} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* DATA TABLE */}
        <section className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text"
                placeholder="Cari alat..."
                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <Box size={14} /> {filteredAlat.length} Unit Terdaftar
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Detail Alat</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Kategori</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Stok</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Manajemen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAlat.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 group-hover:bg-white group-hover:shadow-sm transition-all">
                          <Package size={20} />
                        </div>
                        <span className="font-bold text-slate-700">{a.nama_alat}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold uppercase tracking-tight">
                        {a.kategori || "Tanpa Kategori"}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className={`text-lg font-black ${a.jumlah <= 2 ? 'text-rose-500' : 'text-slate-900'}`}>
                          {a.jumlah}
                        </span>
                        {a.jumlah <= 2 && (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-rose-500 uppercase tracking-tighter">
                            <AlertCircle size={10} /> Stok Rendah
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => {setEditId(a.id); setForm(a); window.scrollTo({top: 0, behavior: 'smooth'})}} 
                          className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"
                          title="Edit"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(a.id)} 
                          className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                          title="Hapus"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}