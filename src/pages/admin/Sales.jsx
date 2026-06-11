import { useState, useEffect } from 'react';
import { FileDown, RefreshCw, Calendar, User, BookOpen, DollarSign } from 'lucide-react';
import api from '../../services/api';

const getStatusBadge = (status) => {
  switch (status) {
    case 'pending':
      return <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Belum Bayar</span>;
    case 'waiting_verification':
      return <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Menunggu Verif</span>;
    case 'paid':
      return <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Lunas</span>;
    case 'rejected':
      return <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Ditolak</span>;
    default:
      return <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">{status}</span>;
  }
};

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const fetchSales = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/sales');
      setSales(res.data);
    } catch (err) {
      setError('Gagal memuat laporan penjualan. Pastikan Anda login sebagai admin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  const handleExportExcel = () => {
    const token = localStorage.getItem('token');
    // Buka URL download langsung di tab baru
    window.open(`http://localhost:5000/api/sales/export/excel?token=${token}`, '_blank');
  };

  const filtered = filterStatus === 'all' ? sales : sales.filter((s) => s.payment_status === filterStatus);

  const totalRevenue = sales.filter(s => s.payment_status === 'paid').reduce((sum, s) => sum + Number(s.total), 0);
  const totalOrders = sales.length;
  const paidCount = sales.filter(s => s.payment_status === 'paid').length;
  const pendingCount = sales.filter(s => s.payment_status === 'waiting_verification').length;

  const tabs = [
    { key: 'all', label: `Semua (${sales.length})` },
    { key: 'paid', label: `Lunas (${paidCount})` },
    { key: 'waiting_verification', label: `Perlu Verif (${pendingCount})` },
    { key: 'pending', label: `Belum Bayar (${sales.filter(s => s.payment_status === 'pending').length})` },
    { key: 'rejected', label: `Ditolak (${sales.filter(s => s.payment_status === 'rejected').length})` },
  ];

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Laporan Penjualan</h1>
          <p className="text-xs text-gray-500 mt-1">Rekap seluruh transaksi dan pendapatan toko buku.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchSales}
            title="Refresh"
            className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-2.5 rounded-xl transition cursor-pointer"
          >
            <RefreshCw size={15} />
          </button>
          <button
            onClick={handleExportExcel}
            className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 transition shadow cursor-pointer"
          >
            <FileDown size={14} /> Export Excel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Total Pesanan</p>
          <p className="text-2xl font-black text-indigo-950 mt-1">{totalOrders}</p>
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Pesanan Lunas</p>
          <p className="text-2xl font-black text-green-600 mt-1">{paidCount}</p>
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Perlu Verifikasi</p>
          <p className="text-2xl font-black text-blue-600 mt-1">{pendingCount}</p>
        </div>
        <div className="bg-white border border-indigo-100 rounded-2xl p-4 shadow-sm bg-linear-to-br from-indigo-50 to-white">
          <p className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider">Total Pendapatan</p>
          <p className="text-lg font-black text-indigo-700 mt-1">Rp {totalRevenue.toLocaleString('id-ID')}</p>
        </div>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 rounded-xl text-xs font-semibold">{error}</div>}

      <div className="flex flex-wrap gap-1 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilterStatus(tab.key)}
            className={`px-4 py-2 text-xs font-bold transition-all border-b-2 focus:outline-none cursor-pointer ${
              filterStatus === tab.key
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-gray-400 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400 text-xs font-semibold">Memuat laporan penjualan...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
          <DollarSign size={36} className="mx-auto text-gray-200 mb-3" />
          <p className="text-xs text-gray-400 font-semibold">Belum ada transaksi dalam kategori ini.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100 text-xs text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-3 font-semibold text-gray-500 uppercase tracking-wider">ID / Tanggal</th>
                  <th className="px-5 py-3 font-semibold text-gray-500 uppercase tracking-wider">Pembeli</th>
                  <th className="px-5 py-3 font-semibold text-gray-500 uppercase tracking-wider">Buku (Qty)</th>
                  <th className="px-5 py-3 font-semibold text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="px-5 py-3 font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((sale) => {
                  const dateObj = new Date(sale.sales_date);
                  const formattedDate = dateObj.toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  });

                  return (
                    <tr key={sale.id} className="hover:bg-gray-50/60 transition">
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="font-bold text-gray-800">#{sale.id}</span>
                        <div className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1">
                          <Calendar size={9} /> {formattedDate}
                        </div>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="font-semibold text-gray-800 flex items-center gap-1">
                          <User size={11} className="text-gray-400" />
                          {sale.user ? sale.user.name : 'N/A'}
                        </div>
                        <div className="text-[10px] text-gray-400 mt-0.5 pl-4">{sale.user ? sale.user.email : ''}</div>
                      </td>
                      <td className="px-5 py-4">
                        {sale.details && sale.details.map((d) => (
                          <div key={d.id} className="flex items-center gap-1.5">
                            <BookOpen size={11} className="text-gray-400 shrink-0" />
                            <span className="font-medium text-gray-700 truncate max-w-40">
                              {d.book ? d.book.title : 'Buku'}
                            </span>
                            <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-1.5 rounded-full">
                              ×{d.qty}
                            </span>
                          </div>
                        ))}
                      </td>
                      <td className="px-5 py-4 font-bold text-indigo-900 whitespace-nowrap">
                        Rp {Number(sale.total).toLocaleString('id-ID')}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        {getStatusBadge(sale.payment_status)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;