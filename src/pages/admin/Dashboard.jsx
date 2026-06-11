import { useState, useEffect } from 'react';
import { BookOpen, Layers, ShoppingBag, BadgeDollarSign, TrendingUp, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalCategories: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingVerification: 0,
  });
  const [recentSales, setRecentSales] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const [booksRes, catRes, salesRes] = await Promise.all([
        api.get('/books'),
        api.get('/categories'),
        api.get('/sales'),
      ]);

      const sales = salesRes.data;
      const revenue = sales
        .filter((s) => s.payment_status === 'paid')
        .reduce((sum, s) => sum + Number(s.total), 0);
      const pending = sales.filter((s) => s.payment_status === 'waiting_verification').length;

      setStats({
        totalBooks: booksRes.data.length,
        totalCategories: catRes.data.length,
        totalOrders: sales.length,
        totalRevenue: revenue,
        pendingVerification: pending,
      });

      // 5 most recent
      setRecentSales(sales.slice(0, 5));
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const cards = [
    {
      label: 'Total Buku',
      value: stats.totalBooks,
      icon: BookOpen,
      color: 'bg-indigo-50 text-indigo-600',
      link: '/admin/books',
    },
    {
      label: 'Kategori',
      value: stats.totalCategories,
      icon: Layers,
      color: 'bg-orange-50 text-orange-600',
      link: '/admin/categories',
    },
    {
      label: 'Total Pesanan',
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: 'bg-blue-50 text-blue-600',
      link: '/admin/sales',
    },
    {
      label: 'Perlu Verifikasi',
      value: stats.pendingVerification,
      icon: RefreshCw,
      color: 'bg-amber-50 text-amber-600',
      link: '/admin/verify-payments',
    },
  ];

  const getStatusBadge = (status) => {
    const map = {
      pending: 'bg-amber-100 text-amber-700',
      waiting_verification: 'bg-blue-100 text-blue-700',
      paid: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700',
    };
    const labels = {
      pending: 'Belum Bayar',
      waiting_verification: 'Perlu Verif',
      paid: 'Lunas',
      rejected: 'Ditolak',
    };
    return (
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${map[status] || 'bg-gray-100 text-gray-600'}`}>
        {labels[status] || status}
      </span>
    );
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard Admin</h1>
          <p className="text-xs text-gray-400 mt-1">Selamat datang kembali! Ini ringkasan toko hari ini.</p>
        </div>
        <button
          onClick={fetchStats}
          className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-2.5 rounded-xl transition cursor-pointer"
          title="Refresh"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            to={card.link}
            className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition group"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${card.color}`}>
              <card.icon size={20} />
            </div>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{card.label}</p>
            <p className="text-3xl font-black text-indigo-950 mt-1 group-hover:text-indigo-700 transition">
              {loading ? '...' : card.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="bg-linear-to-r from-indigo-950 to-slate-800 rounded-3xl p-6 text-white flex items-center justify-between shadow-xl">
        <div>
          <p className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">Total Pendapatan (Lunas)</p>
          <p className="text-3xl font-black mt-1">
            {loading ? '...' : `Rp ${stats.totalRevenue.toLocaleString('id-ID')}`}
          </p>
          <p className="text-xs text-indigo-300 mt-1">Dari {stats.totalOrders} total transaksi</p>
        </div>
        <BadgeDollarSign size={64} className="text-white/10" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
          <h2 className="text-sm font-bold text-gray-800">Transaksi Terbaru</h2>
          <Link to="/admin/sales" className="text-xs font-bold text-orange-600 hover:underline">
            Lihat Semua
          </Link>
        </div>
        {loading ? (
          <div className="text-center py-8 text-xs text-gray-400">Memuat data...</div>
        ) : recentSales.length === 0 ? (
          <div className="text-center py-8 text-xs text-gray-400">Belum ada transaksi.</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {recentSales.map((sale) => (
              <div key={sale.id} className="px-6 py-3 flex items-center justify-between hover:bg-gray-50/50 transition">
                <div>
                  <p className="text-xs font-bold text-gray-800">
                    #{sale.id} — {sale.user ? sale.user.name : 'N/A'}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    {new Date(sale.sales_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-xs font-black text-indigo-950">
                    Rp {Number(sale.total).toLocaleString('id-ID')}
                  </p>
                  {getStatusBadge(sale.payment_status)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <Link to="/admin/books" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl p-4 text-center font-bold text-xs transition shadow">
          + Tambah Buku
        </Link>
        <Link to="/admin/categories" className="bg-orange-500 hover:bg-orange-600 text-white rounded-2xl p-4 text-center font-bold text-xs transition shadow">
          + Tambah Kategori
        </Link>
        <Link to="/admin/verify-payments" className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl p-4 text-center font-bold text-xs transition shadow col-span-2 sm:col-span-1">
          Verifikasi Pembayaran
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;