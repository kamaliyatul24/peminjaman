import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { 
  Box, 
  History, 
  Search, 
  Info, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ArrowRight,
  X
} from "lucide-react";

export default function PeminjamDashboard() {
  const [alat, setAlat] = useState([]);
  const [riwayat, setRiwayat] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedAlat, setSelectedAlat] = useState(null);
  const [jumlahPinjam, setJumlahPinjam] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchData = async () => {
    if (!token) { navigate("/login"); return; }
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [resAlat, resRiwayat] = await Promise.all([
        axios.get("http://localhost:5000/api/alat", { headers }),
        axios.get("http://localhost:5000/api/peminjaman", { headers })
      ]);
      setAlat(resAlat.data);
      setRiwayat(resRiwayat.data); 
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        navigate("/login");
      }
    }
  };

  useEffect(() => { fetchData(); }, []);

  const openPinjamModal = (item) => {
    setSelectedAlat(item);
    setJumlahPinjam(1);
    setShowModal(true);
  };

  const handleKonfirmasiPinjam = async () => {
    if (jumlahPinjam > selectedAlat.jumlah) return alert("Stok tidak mencukupi!");
    try {
      await axios.post(
        "http://localhost:5000/api/peminjaman",
        { alat_id: selectedAlat.id, jumlah: jumlahPinjam },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setShowModal(false);
      fetchData();
    } catch (err) { alert(err.response?.data?.msg || "Gagal meminjam"); }
  };

  const handleKembali = async (id) => {
    if (!window.confirm("Apakah Anda yakin ingin mengembalikan alat ini?")) return;
    try {
      await axios.put(`http://localhost:5000/api/peminjaman/${id}/kembali`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (err) { alert("Gagal mengembalikan alat"); }
  };

  const filteredAlat = alat.filter(item => 
    item.nama_alat.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-10">
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Dashboard Peminjam</h1>
            <p className="text-slate-500 mt-1 font-medium">Temukan alat yang kamu butuhkan untuk praktikum.</p>
          </div>

          <div className="relative w-full md:w-96 group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
              <Search size={20} />
            </div>
            <input 
              type="text"
              placeholder="Cari alat praktikum..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm"
            />
          </div>
        </div>

        {/* SECTION 1: DAFTAR ALAT */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Box size={20}/></div>
            <h2 className="text-xl font-bold text-slate-800">Katalog Alat Tersedia</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredAlat.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <Box size={24} />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.jumlah > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                    {item.jumlah > 0 ? 'Tersedia' : 'Habis'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 truncate">{item.nama_alat}</h3>
                <p className="text-slate-400 text-sm mb-6">{item.kategori || "Peralatan Umum"}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">Stok</span>
                    <span className="text-slate-900 font-bold">{item.jumlah} Unit</span>
                  </div>
                  <button
                    onClick={() => openPinjamModal(item)}
                    disabled={item.jumlah <= 0}
                    className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                      item.jumlah > 0 
                      ? "bg-slate-900 text-white hover:bg-indigo-600 active:scale-95" 
                      : "bg-slate-100 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    Pinjam
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: STATUS PEMINJAMAN */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><History size={20}/></div>
            <h2 className="text-xl font-bold text-slate-800">Riwayat & Status</h2>
          </div>
          
          <div className="bg-white rounded-[32px] shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-200">
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Nama Alat</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Jumlah</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tgl Pinjam</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {riwayat.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4 font-bold text-slate-700">{r.nama_alat}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="px-2 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-600">{r.jumlah}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-sm">{r.tanggal_pinjam}</td>
                      <td className="px-6 py-4">
                        <StatusBadge status={r.status} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        {r.status === 'dipinjam' && (
                          <button
                            onClick={() => handleKembali(r.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded-lg text-xs font-bold shadow-sm transition-all"
                          >
                            Kembalikan
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* MODAL PINJAM */}
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
            <div className="bg-white rounded-[32px] p-8 w-full max-w-md relative z-10 shadow-2xl border border-white">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                  <Info size={24} />
                </div>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400">
                  <X size={20} />
                </button>
              </div>
              
              <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Konfirmasi Pinjam</h2>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                Kamu akan mengajukan peminjaman untuk alat <span className="text-indigo-600 font-bold">{selectedAlat?.nama_alat}</span>.
              </p>
              
              <div className="space-y-4 mb-8">
                <label className="text-sm font-bold text-slate-700 ml-1">Jumlah Unit</label>
                <div className="flex items-center gap-4">
                  <input
                    type="number"
                    min="1"
                    max={selectedAlat?.jumlah}
                    value={jumlahPinjam}
                    onChange={(e) => setJumlahPinjam(parseInt(e.target.value))}
                    className="flex-1 border border-slate-200 rounded-2xl p-4 bg-slate-50 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold"
                  />
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 uppercase font-black">Tersedia</p>
                    <p className="text-lg font-bold text-slate-900">{selectedAlat?.jumlah}</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleKonfirmasiPinjam} 
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-slate-200"
              >
                Konfirmasi Pinjam <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    pending: "bg-amber-50 text-amber-600 border-amber-100",
    dipinjam: "bg-blue-50 text-blue-600 border-blue-100",
    dikembalikan: "bg-emerald-50 text-emerald-600 border-emerald-100",
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider ${styles[status]}`}>
      {status}
    </span>
  );
}