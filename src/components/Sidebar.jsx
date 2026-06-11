import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  BookOpen,
  ClipboardCheck,
  DollarSign,
  LogOut,
  ChevronRight,
} from 'lucide-react';

const menuItems = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/categories', label: 'Kategori', icon: Layers },
  { path: '/admin/books', label: 'Manajemen Buku', icon: BookOpen },
  { path: '/admin/verify-payments', label: 'Verifikasi Bayar', icon: ClipboardCheck },
  { path: '/admin/sales', label: 'Laporan Penjualan', icon: DollarSign },
];

const Sidebar = () => {
  const navigate = useNavigate();

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem('user')) || {};
    } catch {
      return {};
    }
  })();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('storage'));
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-indigo-950 text-white flex flex-col min-h-screen sticky top-0 shadow-2xl">
      <div className="px-6 py-5 border-b border-white/10">
        <span className="text-xl font-black tracking-tight">
          smart<span className="text-orange-500">book</span>
        </span>
        <p className="text-[10px] text-indigo-300 mt-0.5 font-semibold uppercase tracking-widest">
          Admin Panel
        </p>
      </div>

      <div className="px-6 py-4 border-b border-white/10 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center font-black text-white text-sm flex-shrink-0">
          {user.name ? user.name.charAt(0).toUpperCase() : 'A'}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold text-white truncate">{user.name || 'Admin'}</p>
          <p className="text-[10px] text-indigo-300 truncate">{user.email || ''}</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        <div className="text-[9px] font-bold uppercase tracking-widest text-indigo-400 px-3 mb-1">Menu Admin</div>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                isActive
                  ? 'bg-white/15 text-white shadow-sm'
                  : 'text-indigo-200 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <item.icon size={16} className="shrink-0" />
            <span className="flex-1">{item.label}</span>
            <ChevronRight size={12} className="opacity-0 group-hover:opacity-50 transition-opacity" />
          </NavLink>
        ))}
      </nav>

      <div className="px-3 pb-6 border-t border-white/10 pt-4">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-xs font-semibold text-red-300 hover:bg-red-500/10 hover:text-red-400 transition-all cursor-pointer"
        >
          <LogOut size={16} />
          <span>Keluar</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;