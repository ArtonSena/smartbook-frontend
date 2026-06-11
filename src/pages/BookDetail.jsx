import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ChevronLeft, ShoppingBag, Star, HelpCircle, AlertCircle } from 'lucide-react';
import api from '../services/api';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isBuying, setIsBuying] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await api.get('/books');
        const found = response.data.find(b => b.id === parseInt(id));
        setBook(found);
      } catch (err) {
        console.error("Failed to fetch book detail:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleBuy = async () => {
    setError('');
    setSuccess('');

    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    if (quantity < 1) {
      setError('Jumlah pembelian minimal 1 buku.');
      return;
    }

    if (book.stock < quantity) {
      setError('Stok buku tidak mencukupi.');
      return;
    }

    setIsBuying(true);
    try {
      await api.post('/sales', {
        book_id: book.id,
        qty: quantity
      });
      setSuccess('Pemesanan berhasil dibuat! Mengarahkan ke halaman pesanan saya...');
      setTimeout(() => {
        navigate('/my-orders');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memproses pembelian. Silakan coba lagi.');
    } finally {
      setIsBuying(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center text-gray-500 font-semibold">
        Memuat detail buku...
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-black text-red-600">Buku tidak ditemukan</h2>
        <button
          onClick={() => navigate('/books')}
          className="mt-4 bg-orange-500 text-white font-bold px-6 py-2.5 rounded-full hover:bg-orange-600 transition"
        >
          Kembali ke Toko
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-orange-500 transition-colors cursor-pointer"
        >
          <ChevronLeft size={16} />
          <span>Kembali</span>
        </button>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden md:flex">
          <div className="md:w-2/5 bg-gray-100 flex items-center justify-center p-8 border-r border-gray-50">
            <div className="w-64 h-95 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={book.cover_image && book.cover_image.startsWith('http') ? book.cover_image : `http://localhost:5000/uploads/${book.cover_image}`}
                alt={book.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=350&h=450&fit=crop";
                }}
              />
            </div>
          </div>

          <div className="p-8 md:w-3/5 flex flex-col justify-between">
            <div className="space-y-4">
              
              <div className="flex items-center justify-between">
                <span className="bg-orange-50 text-orange-600 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wide">
                  {book.category ? (book.category.name || book.category) : "Umum"}
                </span>
                
                <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <span className="text-gray-400 font-normal ml-1">(5.0)</span>
                </div>
              </div>

              <div>
                <h1 className="text-2xl md:text-3xl font-black text-indigo-950 tracking-tight leading-tight">
                  {book.title}
                </h1>
                <p className="text-xs text-gray-400 mt-1.5 font-medium">
                  Penulis: <span className="text-indigo-950 font-bold">{book.author}</span>
                </p>
              </div>

              <div className="pt-2">
                <h3 className="text-xs font-bold uppercase text-indigo-950 tracking-wider mb-1">
                  Deskripsi Buku
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-light">
                  {book.description || "Tidak ada deskripsi untuk buku ini. Buku terbitan terbaru dengan bahasan lengkap dan mendalam tentang topik terkait, sangat direkomendasikan untuk dibaca."}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2 text-xs">
                <span className="font-bold text-gray-500">Stok Tersedia:</span>
                <span className={`px-2 py-0.5 rounded font-extrabold ${book.stock > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {book.stock} buku
                </span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 space-y-4">
              
              <div className="flex items-baseline gap-2">
                <span className="text-xl md:text-2xl font-black text-indigo-950">
                  Rp {Number(book.price).toLocaleString('id-ID')}
                </span>
              </div>

              {book.stock > 0 ? (
                <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                  <div className="flex items-center border border-gray-200 rounded-full overflow-hidden self-start">
                    <button
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      className="px-3 py-1.5 hover:bg-gray-100 font-bold transition focus:outline-none cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-5 py-1.5 text-xs font-bold text-indigo-950">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(prev => Math.min(book.stock, prev + 1))}
                      className="px-3 py-1.5 hover:bg-gray-100 font-bold transition focus:outline-none cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={handleBuy}
                    disabled={isBuying}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white font-black text-xs uppercase tracking-wider py-3 px-6 rounded-full shadow-lg hover:shadow-orange-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag size={16} />
                    <span>{isBuying ? 'Memproses...' : 'Beli Sekarang'}</span>
                  </button>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs py-3 px-4 rounded-2xl flex items-center gap-2">
                  <AlertCircle size={16} />
                  <span>Maaf, stok buku ini sedang habis. Silakan pilih koleksi buku yang lain.</span>
                </div>
              )}

              {error && (
                <p className="text-red-500 text-xs font-bold text-center mt-2">{error}</p>
              )}
              {success && (
                <p className="text-green-500 text-xs font-bold text-center mt-2">{success}</p>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default BookDetail;