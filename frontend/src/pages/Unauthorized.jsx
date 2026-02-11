import Navbar from "../components/Navbar";

export default function Unauthorized() {
  return (
    <>
      <Navbar />

      <div className="flex items-center justify-center min-h-[70vh] px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-2">
            Akses Ditolak
          </h1>

          <p className="text-gray-600">
            Anda tidak memiliki izin untuk membuka halaman ini.
          </p>
        </div>
      </div>
    </>
  );
}
