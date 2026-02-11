import { useState, useEffect } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

export default function LogAktivitas() {
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    try {
      const res = await API.get("/api/logs");
      setLogs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Riwayat Aktivitas Sistem</h1>
        <div className="overflow-x-auto shadow-md rounded-lg">
          <table className="w-full text-sm text-left border">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-3">Waktu</th>
                <th className="p-3">User</th>
                <th className="p-3">Aksi</th>
                <th className="p-3">Rincian</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    {new Date(log.created_at).toLocaleString("id-ID")}
                  </td>
                  <td className="p-3 font-semibold text-blue-600">
                    {log.username || "System/Deleted"}
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-1 bg-gray-200 rounded text-xs font-bold">
                      {log.aksi}
                    </span>
                  </td>
                  <td className="p-3 text-gray-600">{log.rincian}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}