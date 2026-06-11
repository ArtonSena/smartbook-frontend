import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Search, ShoppingBag, LogOut } from 'lucide-react';
import api from '../services/api';

const Navbar = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check login state
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Listen to storage events to update login state instantly
    const handleStorageChange = () => {
      const token = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');
      if (token && savedUser) {
        setUser(JSON.parse(savedUser));
      } else {
        setUser(null);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/books?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="bg-amber-500 text-white text-xs py-1.5 px-4 text-center font-medium tracking-wide">
        Rayakan Promo Eksklusif Bulan Juni 2026 
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          <Link to="/" className="flex items-center gap-2">
            <span className="text-3xl font-black tracking-tight text-orange-600 font-sans">
              smart<span className="text-indigo-900">book</span>
            </span>
          </Link>

          <form onSubmit={handleSearch} className="w-full md:w-1/2 relative">
            <div className="relative">
              <input
                type="text"
                placeholder="Cari judul buku, penulis, kategori..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-2.5 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all shadow-inner text-sm"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-4 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors flex items-center justify-center cursor-pointer"
              >
                <Search size={16} />
              </button>
            </div>
          </form>

          <div className="flex items-center gap-6">

            <Link to="/my-orders" className="text-gray-600 hover:text-orange-500 transition-colors relative flex items-center gap-2 text-sm font-medium">
              <div className="relative">
                <ShoppingBag size={20} className="text-indigo-950" />
              </div>
              <div className="flex flex-col text-left mt-1">
                <span className="text-xs font-bold text-indigo-950">Keranjang</span>
              </div>
            </Link>

            {user ? (
              <div className="flex items-center gap-3 border-l pl-4">
                <div className="flex-col text-right hidden sm:flex">
                  <span className="text-xs font-semibold text-indigo-950">{user.name}</span>
                </div>
                {user.role === 'admin' ? (
                  <Link
                    to="/admin/dashboard"
                    className="bg-indigo-900 text-white px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-indigo-800 transition"
                  >
                    Admin Panel
                  </Link>
                ) : (
                  <Link
                    to="/my-orders"
                    className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-orange-600 transition"
                  >
                    Pesanan Saya
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 border-l pl-4">
                <Link
                  to="/login"
                  className="text-indigo-900 hover:text-orange-500 font-semibold text-sm transition"
                >
                  Masuk
                </Link>
                <span className="text-gray-300">/</span>
                <Link
                  to="/register"
                  className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-xs font-semibold hover:bg-orange-600 transition shadow-sm"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-center md:justify-start gap-6 py-2.5 overflow-x-auto whitespace-nowrap text-xs font-semibold text-gray-700 select-none">
            <NavLink
              to="/books"
              className={({ isActive }) =>
                `hover:text-orange-600 py-1 transition-colors ${isActive ? 'text-orange-600 border-b-2 border-orange-500' : ''}`
              }
            >
              Semua Buku
            </NavLink>

            <NavLink
              to="/my-orders"
              className={({ isActive }) =>
                `hover:text-orange-600 py-1 transition-colors ${isActive ? 'text-orange-600 border-b-2 border-orange-500' : ''}`
              }
            >
              Order
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `hover:text-orange-600 py-1 transition-colors ${isActive ? 'text-orange-600 border-b-2 border-orange-500' : ''}`
              }
            >
              Tentang Kami
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;