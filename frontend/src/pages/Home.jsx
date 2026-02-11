import { Link } from "react-router-dom"; // Asumsi menggunakan react-router
import Navbar from "../components/Navbar";
import { ArrowRight, ShieldCheck, Clock, FileText } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-32">
        {/* Background Decor */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100 rounded-full blur-[120px] opacity-50"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-100 rounded-full blur-[120px] opacity-50"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center">
          {/* <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-indigo-600 uppercase bg-indigo-50 rounded-full">
            Sistem Inventaris v2.0
          </span> */}
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Pinjam Alat Praktikum <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-emerald-500">
              Jadi Lebih Mudah.
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
            Kelola peminjaman alat laboratorium secara digital, cepat, dan transparan. 
            Pantau status ketersediaan secara real-time dari mana saja.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login"
              className="group flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-slate-200 active:scale-95"
            >
              Mulai Pinjam Sekarang
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            {/* <Link
              to="/about"
              className="px-8 py-4 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Lihat Prosedur
            </Link> */}
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Clock className="text-indigo-600" />}
            title="Proses Cepat"
            desc="Ajukan peminjaman hanya dalam hitungan detik tanpa perlu form kertas."
          />
          <FeatureCard 
            icon={<ShieldCheck className="text-emerald-600" />}
            title="Terverifikasi"
            desc="Setiap peminjaman dipantau langsung oleh petugas untuk keamanan alat."
          />
          <FeatureCard 
            icon={<FileText className="text-blue-600" />}
            title="Laporan Digital"
            desc="Riwayat peminjaman tercatat rapi dan bisa diunduh kapan saja oleh petugas."
          />
        </div>
      </section>

      {/* Footer Simple */}
      <footer className="py-10 text-center border-t border-slate-200">
        <p className="text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} Sarpras App. Built for efficiency.
        </p>
      </footer>
    </div>
  );
}

// Sub-komponen Feature Card
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-500 leading-relaxed">{desc}</p>
    </div>
  );
}