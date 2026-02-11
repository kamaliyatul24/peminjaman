import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { 
  Users, 
  Package, 
  ClipboardList, 
  History, 
  ShieldCheck, 
  ArrowRight,
  Activity
} from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [adminName, setAdminName] = useState("Admin");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const user = localStorage.getItem("username");

    if (!token || role !== "admin") {
      navigate("/login");
    }
    if (user) setAdminName(user);
  }, [navigate]);

  const menuItems = [
    {
      title: "Kelola Alat",
      desc: "Tambah, edit, dan pantau stok alat praktikum.",
      path: "/dashboard/admin/alat",
      icon: <Package size={24} />,
      color: "bg-blue-600",
      lightColor: "bg-blue-50 text-blue-600"
    },
    {
      title: "Kelola User",
      desc: "Atur akun petugas dan hak akses peminjam.",
      path: "/dashboard/admin/users",
      icon: <Users size={24} />,
      color: "bg-emerald-600",
      lightColor: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "Kelola Peminjaman",
      desc: "Validasi dan pantau status sirkulasi alat.",
      path: "/dashboard/admin/peminjaman",
      icon: <ClipboardList size={24} />,
      color: "bg-violet-600",
      lightColor: "bg-violet-50 text-violet-600"
    },
    {
      title: "Log Aktivitas",
      desc: "Lihat rekam jejak sistem dan audit log.",
      path: "/dashboard/admin/logs",
      icon: <Activity size={24} />,
      color: "bg-amber-600",
      lightColor: "bg-amber-50 text-amber-600"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-10">
        {/* Welcome Header */}
        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-[0.2em] mb-2">
              <ShieldCheck size={16} />
              Administrator Access
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              Selamat Datang, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">{adminName}</span>!
            </h1>
            <p className="text-slate-500 mt-2 font-medium">Panel kendali pusat untuk manajemen sistem inventaris.</p>
          </div>
          
          <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
              <Activity size={20} />
            </div>
            <div className="pr-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">System Status</p>
              <p className="text-sm font-bold text-emerald-500 flex items-center gap-1">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Optimal
              </p>
            </div>
          </div>
        </header>

        {/* Quick Stats (Placeholder untuk pengembangan selanjutnya) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard label="Total User" value="24" icon={<Users />} color="text-blue-600" />
          <StatCard label="Alat Terpinjam" value="12" icon={<ClipboardList />} color="text-violet-600" />
          <StatCard label="Log Hari Ini" value="156" icon={<History />} color="text-amber-600" />
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item, index) => (
            <Link 
              key={index} 
              to={item.path}
              className="group relative bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-indigo-100 hover:-translate-y-2 transition-all duration-300 overflow-hidden"
            >
              {/* Background Decoration */}
              <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-5 group-hover:opacity-10 transition-opacity ${item.color}`}></div>
              
              <div className={`w-14 h-14 ${item.lightColor} rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:rotate-[360deg]`}>
                {item.icon}
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                {item.desc}
              </p>
              
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
                Kelola Sekarang <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

function StatCard({ label, value, icon, color }) {
  return (
    <div className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm flex items-center gap-5">
      <div className={`w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <p className="text-2xl font-black text-slate-900">{value}</p>
      </div>
    </div>
  );
}