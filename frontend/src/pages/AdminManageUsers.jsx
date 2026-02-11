import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { 
  UserPlus, 
  ShieldCheck, 
  Trash2, 
  UserCog, 
  User, 
  Key, 
  X, 
  Users,
  Check
} from "lucide-react";

export default function AdminManageUsers() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "petugas",
  });
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [token]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.username || !form.role) return alert("Username dan role wajib diisi");
    if (!form.password && !editId) return alert("Password wajib diisi");

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/users/${editId}`, form, { 
          headers: { Authorization: `Bearer ${token}` } 
        });
        setEditId(null);
      } else {
        await axios.post("http://localhost:5000/api/users", form, { 
          headers: { Authorization: `Bearer ${token}` } 
        });
      }
      setForm({ username: "", password: "", role: "petugas" });
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.msg || "Terjadi kesalahan");
    }
  };

  const handleEdit = (user) => {
    setForm({ username: user.username, password: "", role: user.role });
    setEditId(user.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus user ini?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers();
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      <main className="max-w-7xl mx-auto p-6 lg:p-10">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Kelola Pengguna</h1>
          <p className="text-slate-500 mt-1 font-medium">Atur hak akses dan akun staf atau peminjam.</p>
        </header>

        {/* FORM SECTION */}
        <div className={`mb-12 p-8 rounded-[32px] border transition-all ${
          editId ? "bg-amber-50/50 border-amber-200 shadow-xl shadow-amber-100" : "bg-white border-slate-200 shadow-sm"
        }`}>
          <div className="flex items-center gap-3 mb-8">
            <div className={`p-2.5 rounded-xl ${editId ? "bg-amber-500" : "bg-indigo-600"} text-white shadow-lg`}>
              {editId ? <UserCog size={22} /> : <UserPlus size={22} />}
            </div>
            <h2 className="text-xl font-bold text-slate-800">
              {editId ? "Edit Akun Pengguna" : "Daftarkan Pengguna Baru"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="Contoh: budi_lab"
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Password</label>
              <div className="relative">
                <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder={editId ? "••••••••" : "Masukkan password"}
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Hak Akses / Role</label>
              <div className="relative">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-bold text-slate-700 appearance-none"
                >
                  <option value="petugas">Petugas</option>
                  <option value="peminjam">Peminjam</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleSubmit}
                className={`flex-1 py-4 rounded-2xl font-bold text-white transition-all shadow-lg active:scale-95 ${
                  editId ? "bg-amber-500 hover:bg-amber-600" : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100"
                }`}
              >
                {editId ? "Update User" : "Tambah User"}
              </button>
              {editId && (
                <button 
                  onClick={() => {setEditId(null); setForm({username: "", password: "", role: "petugas"})}} 
                  className="p-4 bg-white text-slate-400 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors"
                >
                  <X size={20} />
                </button>
              )}
            </div>
          </div>
          {editId && <p className="mt-3 text-xs text-amber-600 font-medium ml-1">* Kosongkan password jika tidak ingin mengganti.</p>}
        </div>

        {/* TABLE SECTION */}
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="text-slate-400" size={20} />
              <h3 className="font-bold text-slate-800">Daftar Pengguna Sistem</h3>
            </div>
            <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
              Total: {users.length} User
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">ID</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Identitas User</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Hak Akses</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-20 text-slate-400 italic font-medium">
                      Belum ada pengguna terdaftar dalam database.
                    </td>
                  </tr>
                ) : (
                  users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-4 text-slate-400 font-mono text-xs">#{u.id}</td>
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 group-hover:bg-white group-hover:shadow-sm transition-all">
                            <User size={18} />
                          </div>
                          <span className="font-bold text-slate-700">{u.username}</span>
                        </div>
                      </td>
                      <td className="px-8 py-4">
                        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                          u.role === 'admin' 
                          ? 'bg-rose-50 text-rose-600 border-rose-100' 
                          : u.role === 'petugas' 
                          ? 'bg-indigo-50 text-indigo-600 border-indigo-100' 
                          : 'bg-slate-50 text-slate-600 border-slate-100'
                        }`}>
                          {u.role}
                        </div>
                      </td>
                      <td className="px-8 py-4">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => handleEdit(u)}
                            className="p-2 text-amber-500 hover:bg-amber-50 rounded-xl transition-colors"
                            title="Edit User"
                          >
                            <UserCog size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(u.id)}
                            className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                            title="Hapus User"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}