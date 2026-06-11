import { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Books = () => {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Ambil ?category= dan ?search= dari URL
  const categoryFromUrl = searchParams.get('category') || '';
  const searchFromUrl = searchParams.get('search') || '';

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [booksRes, catRes] = await Promise.all([
          api.get('/books'),
          api.get('/categories'),
        ]);
        setBooks(booksRes.data);
        setCategories(catRes.data);
      } catch {
        setError('Gagal memuat data buku dari server.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Klik chip kategori → update URL param
  const handleCategoryClick = (catName) => {
    if (catName === '') {
      navigate('/books');
    } else {
      navigate(`/books?category=${encodeURIComponent(catName)}`);
    }
  };

  const filtered = books.filter((book) => {
    const q = searchFromUrl.toLowerCase();
    const matchSearch =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q);
    const matchCat =
      categoryFromUrl === '' ||
      (book.category && book.category.name === categoryFromUrl);
    return matchSearch && matchCat;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-linear-to-r from-indigo-950 to-slate-800 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-1">Toko Buku Online Terpercaya</p>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Koleksi Buku Pilihan
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Ribuan judul buku tersedia — dari self-improvement, bisnis, fiksi, hingga teknologi
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Jelajahi Kategori</span>
              <p className="text-sm font-black text-indigo-950 leading-tight">
                {categoryFromUrl ? `Kategori: ${categoryFromUrl}` : 'Semua Koleksi Buku'}
              </p>
            </div>
            {categoryFromUrl && (
              <button
                onClick={() => handleCategoryClick('')}
                className="text-xs text-orange-500 hover:text-orange-700 font-semibold underline underline-offset-2 transition"
              >
                Lihat Semua
              </button>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => handleCategoryClick('')}
              className={`text-xs font-bold px-4 py-1.5 rounded-full transition cursor-pointer ${
                categoryFromUrl === ''
                  ? 'bg-indigo-950 text-white shadow'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-700'
              }`}
            >
              Semua
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.name)}
                className={`text-xs font-bold px-4 py-1.5 rounded-full transition cursor-pointer ${
                  categoryFromUrl === cat.name
                    ? 'bg-indigo-950 text-white shadow'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-700'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="text-center py-20 text-gray-400 text-sm font-semibold">
            Memuat koleksi buku...
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold p-4 rounded-2xl text-center">
            {error}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20">
            <BookOpen size={48} className="mx-auto text-gray-200 mb-4" />
            <p className="text-sm font-bold text-gray-400">
              Buku tidak ditemukan.
            </p>
            <p className="text-xs text-gray-300 mt-1">
              Coba ubah kata kunci pencarian atau pilih kategori lain.
            </p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            <p className="text-xs text-gray-400 mb-4 font-semibold">
              Menampilkan <span className="text-indigo-950">{filtered.length}</span> buku
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
              {filtered.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// ——— BookCard inline ———
const BookCard = ({ book }) => {
  const imgSrc =
    book.cover_image
      ? book.cover_image.startsWith('http')
        ? book.cover_image
        : `http://localhost:5000/uploads/${book.cover_image}`
      : 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=420&fit=crop';

  return (
    <Link
      to={`/books/${book.id}`}
      className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
    >
      <div className="relative h-52 overflow-hidden bg-gray-100">
        <img
          src={imgSrc}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src =
              'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=420&fit=crop';
          }}
        />
        {book.category && (
          <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
            {book.category.name}
          </span>
        )}
        {book.stock === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-red-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide">
              Stok Habis
            </span>
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col flex-1">
        <h3 className="text-xs font-bold text-gray-800 line-clamp-2 leading-snug group-hover:text-indigo-700 transition">
          {book.title}
        </h3>
        <p className="text-[10px] text-gray-400 mt-1 truncate">{book.author}</p>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-xs font-black text-orange-600">
            Rp {Number(book.price).toLocaleString('id-ID')}
          </span>
          <span className="text-[10px] bg-indigo-950 text-white font-bold px-2.5 py-1 rounded-full group-hover:bg-orange-500 transition">
            Beli
          </span>
        </div>
      </div>
    </Link>
  );
};

export default Books;