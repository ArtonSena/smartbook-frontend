import { Link } from 'react-router-dom';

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
            {typeof book.category === 'object' ? book.category.name : book.category}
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

export default BookCard;