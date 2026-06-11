import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MessageCircle, Star } from 'lucide-react';
import api from '../services/api';

const promoSlides = [
  {
    id: 1,
    title: "Special Offer",
    subtitle: "BUNDLING KELUARGA PANIK 2",
    date: "29 Mei - 10 Juni 2026",
    tagline: "Dapatkan paket buku pilihan keluarga dengan harga super hemat & gratis poster tinggi badan anak!",
    bgColor: "bg-amber-300",
    textColor: "text-indigo-950",
    buttonText: "Selengkapnya",
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=350&h=450&fit=crop"
  },
  {
    id: 2,
    title: "Buku Pilihan",
    subtitle: "ATOMIC HABITS - JAMES CLEAR",
    date: "Edisi Terlaris 2026",
    tagline: "Perubahan kecil yang memberikan hasil luar biasa dalam hidup Anda. Hemat 15% hari ini!",
    bgColor: "bg-blue-600",
    textColor: "text-white",
    buttonText: "Beli Sekarang",
    badge: "Best Seller Internasional",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=350&h=450&fit=crop"
  },
  {
    id: 3,
    title: "Belajar Investasi",
    subtitle: "THE PSYCHOLOGY OF MONEY",
    date: "Promo Investasi Pintar",
    tagline: "Pahami bagaimana emosi Anda memengaruhi keputusan finansial. Pelajaran abadi tentang kekayaan.",
    bgColor: "bg-emerald-600",
    textColor: "text-white",
    buttonText: "Baca Deskripsi",
    badge: "Terpopuler Finansial",
    image: "https://images.unsplash.com/photo-1553729459-9e9b6f8e5b8c?w=350&h=450&fit=crop"
  }
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const booksRes = await api.get('/books');
        setBooks(booksRes.data);
      } catch (err) {
        console.error("Failed to fetch books from backend:", err);
      }

      try {
        const categoriesRes = await api.get('/categories');
        setCategories(categoriesRes.data);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  // Slide navigation
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? promoSlides.length - 1 : prev - 1));
  };
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === promoSlides.length - 1 ? 0 : prev + 1));
  };

  // Auto rotate slides
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Filter editor choice books (4 books or take from state)
  const editorChoiceBooks = books.slice(0, 6);
  // Default fallback books if DB is empty
  const defaultBooks = [
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      price: 125000,
      cover_image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=200&h=280&fit=crop",
      category: { name: "Self Improvement" }
    },
    {
      id: 2,
      title: "The Psychology of Money",
      author: "Morgan Housel",
      price: 110000,
      cover_image: "https://images.unsplash.com/photo-1553729459-9e9b6f8e5b8c?w=200&h=280&fit=crop",
      category: { name: "Finance" }
    },
    {
      id: 3,
      title: "Deep Work",
      author: "Cal Newport",
      price: 95000,
      cover_image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=280&fit=crop",
      category: { name: "Productivity" }
    },
    {
      id: 4,
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      price: 150000,
      cover_image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&h=280&fit=crop",
      category: { name: "Psychology" }
    }
  ];

  const displayedEditorChoice = editorChoiceBooks.length > 0 ? editorChoiceBooks : defaultBooks;

  return (
    <div className="bg-gray-50 min-h-screen pb-16 relative">

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="relative rounded-3xl overflow-hidden shadow-lg h-115 md:h-100">
          <div className="w-full h-full relative">
            {promoSlides.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 flex items-center justify-between p-8 md:p-16 ${slide.bgColor} ${slide.textColor} ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
              >
                <div className="flex-1 max-w-xl text-left space-y-4">
                  <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {slide.title}
                  </span>
                  <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                    {slide.subtitle}
                  </h1>
                  <p className="text-sm md:text-base font-semibold opacity-90">
                    {slide.date}
                  </p>
                  <p className="text-xs md:text-sm opacity-80 leading-relaxed font-light">
                    {slide.tagline}
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <Link
                      to="/books"
                      className="bg-red-600 text-white font-bold px-6 py-3 rounded-full hover:bg-red-700 transition shadow-md text-xs uppercase"
                    >
                      {slide.buttonText}
                    </Link>
                    <span className="text-xs font-semibold opacity-75">{slide.badge}</span>
                  </div>
                </div>

                <div className="hidden md:block w-72 h-80 rounded-2xl overflow-hidden shadow-2xl rotate-6 transform hover:rotate-0 transition-transform duration-500">
                  <img
                    src={slide.image}
                    alt={slide.subtitle}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/60 text-gray-800 p-2.5 rounded-full z-20 transition-all backdrop-blur-sm focus:outline-none cursor-pointer"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/60 text-gray-800 p-2.5 rounded-full z-20 transition-all backdrop-blur-sm focus:outline-none cursor-pointer"
          >
            <ChevronRight size={24} />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {promoSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all ${idx === currentSlide ? 'bg-orange-600 w-6' : 'bg-gray-400'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-black text-indigo-950 tracking-tight">
            Buku Pilihan Editor
          </h2>
          <Link
            to="/books"
            className="text-xs font-bold text-orange-600 hover:text-orange-700 hover:underline transition-all"
          >
            Lihat Semua
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">

          <div className="bg-amber-400 rounded-3xl p-6 flex flex-col justify-between items-center text-center shadow-md relative overflow-hidden h-95 lg:h-auto group">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-amber-300 rounded-full group-hover:scale-150 transition-transform duration-700" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-amber-500 rounded-full group-hover:scale-110 transition-transform duration-700" />

            <div className="relative z-10">
              <h3 className="text-lg font-black text-indigo-950 leading-tight">
                Buku Pilihan Editor Edisi Juni 2026
              </h3>
              <div className="w-12 h-1 bg-indigo-950 mx-auto my-3 rounded-full" />
            </div>

            <div className="relative z-10 w-36 h-48 rounded-xl overflow-hidden shadow-xl transform group-hover:scale-105 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&h=280&fit=crop"
                alt="Highlight Book"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative z-10">
              <p className="text-[10px] uppercase font-bold text-indigo-900 tracking-wide mb-1">
                Koleksi Paling Dicari
              </p>
              <Link
                to="/books"
                className="bg-indigo-950 text-white text-[11px] font-bold px-4 py-2 rounded-full hover:bg-indigo-900 transition-colors shadow"
              >
                Lihat Koleksi
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3 overflow-x-auto py-2 flex gap-4 scrollbar-thin">
            {displayedEditorChoice.map((book) => {
              return (
                <div
                  key={book.id}
                  className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 w-44 shrink-0 flex flex-col justify-between group cursor-pointer"
                >
                  <Link to={`/books/${book.id}`} className="space-y-3 block">
                    <div className="w-full h-44 rounded-xl overflow-hidden relative shadow-inner">
                      <img
                        src={book.cover_image && book.cover_image.startsWith('http') ? book.cover_image : `http://localhost:5000/uploads/${book.cover_image}`}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&h=280&fit=crop";
                        }}
                      />
                    </div>

                    <div>
                      <span className="text-[9px] font-bold uppercase text-orange-500 block mb-0.5">
                        {book.category ? (book.category.name || book.category) : "Umum"}
                      </span>
                      <h4 className="text-xs font-bold text-indigo-950 line-clamp-2 leading-tight min-h-8 group-hover:text-orange-600 transition-colors">
                        {book.title}
                      </h4>
                      <p className="text-[10px] text-gray-400 truncate mt-0.5">
                        {book.author}
                      </p>
                    </div>
                  </Link>

                  <div className="mt-3 pt-2 border-t border-gray-50">
                    <div className="flex items-center gap-1 text-[9px] text-amber-500 mb-1">
                      <Star size={10} fill="currentColor" />
                      <Star size={10} fill="currentColor" />
                      <Star size={10} fill="currentColor" />
                      <Star size={10} fill="currentColor" />
                      <Star size={10} fill="currentColor" />
                      <span className="text-gray-400 font-normal ml-0.5">(5.0)</span>
                    </div>

                    <div className="flex flex-col">
                      <span className="text-xs font-black text-indigo-950">
                        Rp {Number(book.price).toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-indigo-950 py-14 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">Koleksi Lengkap Per Topik</p>
            <h2 className="text-2xl font-black tracking-tight">
              Telusuri Kategori Terpopuler
            </h2>
            <p className="text-indigo-300 text-sm mt-2 max-w-xl">
              Temukan ribuan judul buku terbaik berdasarkan topik yang paling diminati pembaca Indonesia
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {(categories.length > 0 ? categories : [
              { name: 'Self Improvement', desc: 'Kembangkan diri, bangun kebiasaan baik' },
              { name: 'Finance', desc: 'Investasi, keuangan, dan kebebasan finansial' },
              { name: 'Productivity', desc: 'Fokus lebih dalam, hasilkan lebih banyak' },
              { name: 'Psychology', desc: 'Pahami pikiran & perilaku manusia' },
              { name: 'Fiksi', desc: 'Petualangan, drama, dan dunia imajinasi' },
              { name: 'Teknologi', desc: 'Coding, AI, dan masa depan digital' },
              { name: 'Novel', desc: 'Cerita panjang yang menginspirasi' },
            ]).map((cat, idx) => {
              const name = cat.name || cat;
              const desc = cat.desc || 'Temukan koleksi buku pilihan terbaik';
              return (
                <Link
                  key={idx}
                  to={`/books?category=${encodeURIComponent(name)}`}
                  className="bg-white/5 border border-white/10 hover:border-orange-400/50 hover:bg-white/10 p-5 rounded-2xl transition-all duration-300 block group"
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest text-orange-400 mb-1">Kategori</p>
                  <h3 className="text-sm font-black text-white group-hover:text-orange-300 transition-colors leading-tight">{name}</h3>
                  <p className="text-[11px] text-indigo-300 mt-1.5 leading-snug">{desc}</p>
                  <div className="mt-3 text-[10px] font-bold text-orange-400 group-hover:underline">Lihat Buku →</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-black text-indigo-950 tracking-tight">
            Buku Rilisan Terbaru
          </h2>
          <Link
            to="/books"
            className="text-xs font-bold text-orange-600 hover:text-orange-700 hover:underline transition"
          >
            Lihat Semua
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {(books.length > 0 ? books : defaultBooks).map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between group cursor-pointer"
            >
              <Link to={`/books/${book.id}`} className="space-y-2.5 block">
                <div className="w-full h-40 rounded-xl overflow-hidden shadow-inner">
                  <img
                    src={book.cover_image && book.cover_image.startsWith('http') ? book.cover_image : `http://localhost:5000/uploads/${book.cover_image}`}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition duration-300"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&h=280&fit=crop";
                    }}
                  />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-indigo-950 line-clamp-2 leading-tight min-h-7.5 group-hover:text-orange-600 transition-colors">
                    {book.title}
                  </h4>
                  <p className="text-[9px] text-gray-400 truncate mt-0.5">
                    {book.author}
                  </p>
                </div>
              </Link>
              <div className="mt-2 pt-1.5 border-t border-gray-50 flex items-center justify-between">
                <span className="text-[11px] font-black text-indigo-900">
                  Rp {book.price.toLocaleString('id-ID')}
                </span>
                <span className="text-[9px] bg-green-50 text-green-700 font-bold px-1.5 py-0.5 rounded">
                  Tersedia
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;