import { useState, useEffect, useRef } from 'react';
import { Plus, Trash2, Pencil, X, UploadCloud, BookOpen, PackageSearch } from 'lucide-react';
import api from '../../services/api';

const EMPTY_FORM = { title: '', author: '', price: '', stock: '', category_id: '', description: '' };

const BooksAdmin = () => {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [editBook, setEditBook] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM);
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef();

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await api.get('/books');
      setBooks(res.data);
    } catch {
      setError('Gagal memuat data buku.');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch {
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchCategories();
  }, []);

  const openAdd = () => {
    setEditBook(null);
    setForm(EMPTY_FORM);
    setCoverFile(null);
    setCoverPreview('');
    setShowModal(true);
  };

  const openEdit = (book) => {
    setEditBook(book);
    setForm({
      title: book.title,
      author: book.author,
      price: book.price,
      stock: book.stock,
      category_id: book.category_id ?? '',
      description: book.description ?? '',
    });
    setCoverFile(null);
    setCoverPreview(
      book.cover_image
        ? book.cover_image.startsWith('http')
          ? book.cover_image
          : `http://localhost:5000/uploads/${book.cover_image}`
        : ''
    );
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditBook(null);
    setForm(EMPTY_FORM);
    setCoverFile(null);
    setCoverPreview('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // mencegah refrsh halaman
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      if (editBook) {
        await api.put(`/books/${editBook.id}`, {
          title: form.title,
          author: form.author,
          price: Number(form.price),
          stock: Number(form.stock),
          category_id: form.category_id || null,
          description: form.description,
        });
        setSuccess('Buku berhasil diperbarui!');
      } else {
        const fd = new FormData();
        fd.append('title', form.title);
        fd.append('author', form.author);
        fd.append('price', Number(form.price));
        fd.append('stock', Number(form.stock));
        if (form.category_id) fd.append('category_id', form.category_id);
        if (form.description) fd.append('description', form.description);
        if (coverFile) fd.append('cover_image', coverFile);

        await api.post('/books', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        setSuccess('Buku berhasil ditambahkan!');
      }
      fetchBooks();
      closeModal();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus buku ini?')) return;
    setError('');
    try {
      await api.delete(`/books/${id}`);
      setSuccess('Buku berhasil dihapus!');
      fetchBooks();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menghapus buku.');
    }
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Manajemen Buku</h1>
          <p className="text-xs text-gray-500 mt-1">Tambah, edit, dan hapus koleksi buku di toko.</p>
        </div>
        <button
          onClick={openAdd}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 transition shadow cursor-pointer"
        >
          <Plus size={15} /> Tambah Buku
        </button>
      </div>

      {success && <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-2.5 rounded-xl text-xs font-semibold">{success}</div>}
      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 rounded-xl text-xs font-semibold">{error}</div>}

      {loading ? (
        <div className="text-center py-12 text-gray-400 text-xs font-semibold">Memuat data buku...</div>
      ) : books.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
          <PackageSearch size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-xs text-gray-400 font-semibold">Belum ada buku. Klik "Tambah Buku" untuk mulai.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100 text-xs text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-3 font-semibold text-gray-500 uppercase tracking-wider">Cover</th>
                  <th className="px-5 py-3 font-semibold text-gray-500 uppercase tracking-wider">Judul & Penulis</th>
                  <th className="px-5 py-3 font-semibold text-gray-500 uppercase tracking-wider">Kategori</th>
                  <th className="px-5 py-3 font-semibold text-gray-500 uppercase tracking-wider">Harga</th>
                  <th className="px-5 py-3 font-semibold text-gray-500 uppercase tracking-wider">Stok</th>
                  <th className="px-5 py-3 font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {books.map((book) => (
                  <tr key={book.id} className="hover:bg-gray-50/60 transition">
                    <td className="px-5 py-3">
                      <div className="w-9 h-12 rounded overflow-hidden bg-gray-100 shadow-sm shrink-0">
                        <img
                          src={
                            book.cover_image
                              ? book.cover_image.startsWith('http')
                                ? book.cover_image
                                : `http://localhost:5000/uploads/${book.cover_image}`
                              : 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=80&h=110&fit=crop'
                          }
                          alt={book.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=80&h=110&fit=crop';
                          }}
                        />
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <p className="font-bold text-gray-800 leading-tight">{book.title}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{book.author}</p>
                    </td>
                    <td className="px-5 py-3">
                      <span className="bg-indigo-50 text-indigo-700 font-semibold px-2 py-0.5 rounded-full text-[11px]">
                        {book.category ? book.category.name : '—'}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-bold text-gray-700">
                      Rp {Number(book.price).toLocaleString('id-ID')}
                    </td>
                    <td className="px-5 py-3">
                      <span className={`font-bold px-2 py-0.5 rounded-full text-[11px] ${book.stock > 5 ? 'bg-green-50 text-green-700' : book.stock > 0 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'}`}>
                        {book.stock} pcs
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEdit(book)}
                          className="bg-amber-50 hover:bg-amber-100 text-amber-700 p-1.5 rounded-lg transition cursor-pointer"
                          title="Edit"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(book.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 p-1.5 rounded-lg transition cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-200 p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center px-6 pt-6 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <BookOpen size={18} className="text-indigo-600" />
                <h2 className="text-sm font-bold text-gray-800">
                  {editBook ? 'Edit Buku' : 'Tambah Buku Baru'}
                </h2>
              </div>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {!editBook && (
                <div>
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
                    Upload Cover Buku
                  </label>
                  <div
                    onClick={() => fileRef.current.click()}
                    className="border-2 border-dashed border-gray-200 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-indigo-400 transition group h-36 overflow-hidden"
                  >
                    {coverPreview ? (
                      <img src={coverPreview} alt="preview" className="h-full object-contain rounded-lg" />
                    ) : (
                      <>
                        <UploadCloud size={28} className="text-gray-300 group-hover:text-indigo-400 transition" />
                        <p className="text-xs text-gray-400">Klik untuk pilih gambar cover</p>
                      </>
                    )}
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">Judul Buku *</label>
                  <input
                    required
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Judul buku..."
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">Penulis *</label>
                  <input
                    required
                    type="text"
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    placeholder="Nama penulis..."
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">Kategori</label>
                  <select
                    value={form.category_id}
                    onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="">— Pilih Kategori —</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">Harga (Rp) *</label>
                  <input
                    required
                    type="number"
                    min={0}
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="Contoh: 75000"
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">Stok *</label>
                  <input
                    required
                    type="number"
                    min={0}
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    placeholder="Contoh: 50"
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">Deskripsi</label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Deskripsi singkat buku (opsional)..."
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 rounded-xl transition cursor-pointer"
                >
                  {submitting ? 'Menyimpan...' : editBook ? 'Simpan Perubahan' : 'Tambah Buku'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BooksAdmin;