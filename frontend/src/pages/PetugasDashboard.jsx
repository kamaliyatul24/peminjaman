import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { 
  CheckCircle2, 
  XCircle, 
  Printer, 
  Clock, 
  ClipboardList, 
  ArrowRightLeft,
  Search
} from "lucide-react";

export default function PetugasDashboard() {
  const [dataPeminjaman, setDataPeminjaman] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchData = async () => {
    if (!token) { navigate("/login"); return; }
    try {
      const res = await axios.get("http://localhost:5000/api/peminjaman", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDataPeminjaman(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Gagal mengambil data", err);
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleApprove = async (id) => {
    if (!window.confirm("Setujui peminjaman ini? Stok alat akan otomatis berkurang.")) return;
    try {
      await axios.put(`http://localhost:5000/api/peminjaman/${id}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Peminjaman disetujui!");
      fetchData();
    } catch (err) { alert(err.response?.data?.msg || "Gagal menyetujui"); }
  };

  const handleReject = async (id) => {
    if (!window.confirm("Yakin ingin menolak pengajuan ini?")) return;
    try {
      await axios.put(`http://localhost:5000/api/peminjaman/${id}/reject`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Peminjaman ditolak");
      fetchData();
    } catch (err) { alert("Gagal menolak"); }
  };

  const handlePrintLaporan = () => { window.print(); };

  const filteredData = dataPeminjaman.filter(item => 
    item.User?.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.Alat?.nama_alat.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Dashboard Petugas</h1>
            <p className="text-slate-500 mt-1 font-medium">Verifikasi pengajuan dan pantau sirkulasi alat praktikum.</p>
          </div>
          <button 
            onClick={handlePrintLaporan}
            className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-5 py-3 rounded-2xl font-bold hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <Printer size={20} /> Cetak Laporan
          </button>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard title="Menunggu" count={dataPeminjaman.filter(i => i.status === 'pending').length} icon={<Clock/>} color="amber" />
          <StatCard title="Dipinjam" count={dataPeminjaman.filter(i => i.status === 'dipinjam').length} icon={<ArrowRightLeft/>} color="indigo" />
          <StatCard title="Selesai" count={dataPeminjaman.filter(i => i.status === 'dikembalikan').length} icon={<CheckCircle2/>} color="emerald" />
        </div>

        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-slate-900 text-white rounded-lg"><ClipboardList size={20}/></div>
              <h2 className="text-xl font-bold text-slate-800">Daftar Aktivitas</h2>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" placeholder="Cari peminjam atau alat..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Peminjam</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Alat</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-center">Jumlah</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Tgl Pinjam</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-center">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr><td colSpan="6" className="text-center py-10 text-slate-400">Memuat data...</td></tr>
                ) : filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-700">{item.User?.username}</td>
                    <td className="px-6 py-4 font-medium text-slate-600">{item.Alat?.nama_alat}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-slate-100 px-2 py-1 rounded-md text-xs font-bold">{item.jumlah}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">{item.tanggal_pinjam}</td>
                    <td className="px-6 py-4 text-center"><StatusBadge status={item.status} /></td>
                    <td className="px-6 py-4 text-right">
                      {item.status === "pending" && (
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleApprove(item.id)} className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all"><CheckCircle2 size={18} /></button>
                          <button onClick={() => handleReject(item.id)} className="p-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all"><XCircle size={18} /></button>
                        </div>
                      )}
                      {item.status === "dipinjam" && <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded-lg">AKTIF</span>}
                      {item.status === "dikembalikan" && <span className="text-[10px] font-bold text-slate-400">SELESAI</span>}
                      {item.status === "ditolak" && <span className="text-[10px] font-bold text-rose-400">DITOLAK</span>}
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

// Sub-Component StatCard
function StatCard({ title, count, icon, color }) {
  const colors = {
    amber: "bg-amber-50 text-amber-600",
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-600"
  };
  return (
    <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-xl ${colors[color]}`}>{icon}</div>
        <div>
          <p className="text-sm font-bold text-slate-500 uppercase">{title}</p>
          <p className="text-2xl font-black text-slate-900">{count}</p>
        </div>
      </div>
    </div>
  );
}

// Sub-Component Badge
function StatusBadge({ status }) {
  const styles = {
    pending: "bg-amber-50 text-amber-600 border-amber-100",
    dipinjam: "bg-indigo-50 text-indigo-600 border-indigo-100",
    dikembalikan: "bg-emerald-50 text-emerald-600 border-emerald-100",
    ditolak: "bg-rose-50 text-rose-600 border-rose-100",
  };
  const labels = { pending: "Menunggu", dipinjam: "Dipinjam", dikembalikan: "Kembali", ditolak: "Ditolak" };

  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider ${styles[status]}`}>
      {labels[status] || status}
    </span>
  );
}