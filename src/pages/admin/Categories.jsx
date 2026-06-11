import { useState, useEffect } from "react";
import { Trash2, Plus, Pencil } from "lucide-react";
import api from "../../services/api";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [newCat, setNewCat] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({ id: "", name: "" });

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      setError("Gagal memuat kategori.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const addCategory = async () => {
    setError("");
    setSuccess("");
    if (!newCat.trim()) return;

    try {
      await api.post("/categories", { name: newCat.trim() });
      setSuccess("Kategori berhasil ditambahkan!");
      setNewCat("");
      fetchCategories();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Gagal menambahkan kategori.");
    }
  };

  const editCategory = (category) => {
    setEditData({
      id: category.id,
      name: category.name,
    });

    setShowEditModal(true);
  };

  const updateCategory = async () => {
    setError("");
    setSuccess("");

    try {
      await api.put(`/categories/${editData.id}`, {
        name: editData.name,
      });

      setSuccess("Kategori berhasil diupdate!");
      setShowEditModal(false);
      fetchCategories();

      setTimeout(() => {
        setSuccess("");
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Gagal mengupdate kategori.");
    }
  };

  const deleteCategory = async (id) => {
    setError("");
    setSuccess("");
    if (!window.confirm("Yakin ingin menghapus kategori ini?")) return;

    try {
      await api.delete(`/categories/${id}`);
      setSuccess("Kategori berhasil dihapus!");
      fetchCategories();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Gagal menghapus kategori.");
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Manajemen Kategori</h1>
        <p className="text-xs text-gray-500 mt-1">
          Kelola daftar kategori buku untuk etalase toko.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm max-w-2xl">
        {success && (
          <div className="mb-4 bg-green-50 text-green-700 p-3 rounded-xl text-xs font-semibold">
            {success}
          </div>
        )}
        {error && (
          <div className="mb-4 bg-red-50 text-red-700 p-3 rounded-xl text-xs font-semibold">
            {error}
          </div>
        )}

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCategory()}
            placeholder="Ketik nama kategori baru..."
            className="flex-1 bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
          />
          <button
            onClick={addCategory}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-700 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus size={16} /> Tambah
          </button>
        </div>

        {loading ? (
          <div className="text-center text-xs text-gray-500 py-6">
            Memuat kategori...
          </div>
        ) : (
          <ul className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
            {categories.map((cat) => (
              <li
                key={cat.id}
                className="p-4 flex justify-between items-center hover:bg-gray-50 transition"
              >
                <span className="font-semibold text-gray-700 text-sm">
                  {cat.name}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => editCategory(cat)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-50 text-amber-500 hover:bg-amber-100 transition"
                    title="Edit"
                  >
                    <Pencil size={14} />
                  </button>

                  <button
                    onClick={() => deleteCategory(cat.id)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-100 transition"
                    title="Hapus"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </li>
            ))}
            {categories.length === 0 && (
              <li className="p-4 text-center text-xs text-gray-400">
                Belum ada kategori yang ditambahkan.
              </li>
            )}
          </ul>
        )}
              </div>

      {showEditModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold text-gray-800">
                Edit Kategori
              </h2>

              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase">
                Nama Kategori *
              </label>

              <input
                type="text"
                value={editData.name}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    name: e.target.value,
                  })
                }
                className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 p-6 pt-0">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-5 py-2 rounded-xl bg-gray-100 text-gray-700 text-sm font-semibold hover:bg-gray-200"
              >
                Batal
              </button>

              <button
                onClick={updateCategory}
                className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
              >
                Simpan Perubahan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
