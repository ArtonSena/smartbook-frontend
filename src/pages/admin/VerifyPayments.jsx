import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Check, X, Calendar, DollarSign, User, BookOpen, AlertCircle, RefreshCw } from 'lucide-react';
import api from '../../services/api';

const VerifyPayments = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [verifyingId, setVerifyingId] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [activeTab, setActiveTab] = useState('waiting_verification'); // 'waiting_verification', 'paid', 'rejected', 'all'
  const [selectedReceipt, setSelectedReceipt] = useState(null); // Full size preview modal
  const navigate = useNavigate();

  const fetchSales = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/sales');
      setSales(response.data);
    } catch (err) {
      setError('Gagal memuat data transaksi. Pastikan Anda masuk sebagai Admin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (!token || !savedUser) {
      navigate('/login');
      return;
    }
    const parsedUser = JSON.parse(savedUser);
    if (parsedUser.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchSales();
  }, [navigate]);

  const handleVerify = async (orderId, newStatus) => {
    setVerifyingId(orderId);
    setSuccessMsg('');
    setError('');
    try {
      const response = await api.put(`/sales/${orderId}/verify`, { status: newStatus });
      setSuccessMsg(`Transaksi #${orderId} berhasil di-update menjadi ${newStatus}`);
      // Refresh list
      fetchSales();
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mengubah status verifikasi.');
    } finally {
      setVerifyingId(null);
    }
  };

  const filteredSales = sales.filter((sale) => {
    if (activeTab === 'all') return true;
    return sale.payment_status === activeTab;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Belum Bayar</span>;
      case 'waiting_verification':
        return <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Butuh Verifikasi</span>;
      case 'paid':
        return <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Lunas</span>;
      case 'rejected':
        return <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Ditolak</span>;
      default:
        return <span className="bg-gray-100 text-gray-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">{status}</span>;
    }
  };

  return (
    <div className="space-y-6 text-left">
      
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Verifikasi Pembayaran</h1>
        <p className="text-xs text-gray-500 mt-1">Review bukti transfer pembeli dan sahkan pemesanan buku.</p>
      </div>

      <div className="flex border-b border-gray-200 gap-2">
        <button
          onClick={() => setActiveTab('waiting_verification')}
          className={`px-4 py-2 text-xs font-bold transition-all border-b-2 focus:outline-none cursor-pointer ${
            activeTab === 'waiting_verification'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Butuh Verifikasi ({sales.filter(s => s.payment_status === 'waiting_verification').length})
        </button>
        <button
          onClick={() => setActiveTab('paid')}
          className={`px-4 py-2 text-xs font-bold transition-all border-b-2 focus:outline-none cursor-pointer ${
            activeTab === 'paid'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Lunas ({sales.filter(s => s.payment_status === 'paid').length})
        </button>
        <button
          onClick={() => setActiveTab('rejected')}
          className={`px-4 py-2 text-xs font-bold transition-all border-b-2 focus:outline-none cursor-pointer ${
            activeTab === 'rejected'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Ditolak ({sales.filter(s => s.payment_status === 'rejected').length})
        </button>
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 text-xs font-bold transition-all border-b-2 focus:outline-none cursor-pointer ${
            activeTab === 'all'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Semua ({sales.length})
        </button>
      </div>

      {successMsg && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-2.5 rounded-xl text-xs font-semibold">
          {successMsg}
        </div>
      )}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 rounded-xl text-xs font-semibold">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-gray-500 text-xs font-semibold">
          Memuat antrean verifikasi pembayaran...
        </div>
      ) : filteredSales.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
          <p className="text-xs text-gray-500 font-bold">Tidak ada transaksi dalam kategori ini.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-left text-xs">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 font-semibold text-gray-600 uppercase tracking-wider">ID / Tanggal</th>
                  <th className="px-6 py-3 font-semibold text-gray-600 uppercase tracking-wider">Pembeli</th>
                  <th className="px-6 py-3 font-semibold text-gray-600 uppercase tracking-wider">Buku (Qty)</th>
                  <th className="px-6 py-3 font-semibold text-gray-600 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 font-semibold text-gray-600 uppercase tracking-wider">Bukti Transfer</th>
                  <th className="px-6 py-3 font-semibold text-gray-600 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {filteredSales.map((sale) => {
                  const dateObj = new Date(sale.sales_date);
                  const formattedDate = dateObj.toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  });

                  return (
                    <tr key={sale.id} className="hover:bg-gray-50/50 transition duration-150">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-bold text-gray-800">#{sale.id}</span>
                        <div className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1">
                          <Calendar size={10} />
                          <span>{formattedDate}</span>
                        </div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-semibold text-indigo-950 flex items-center gap-1">
                          <User size={12} className="text-gray-400" />
                          <span>{sale.user ? sale.user.name : 'N/A'}</span>
                        </div>
                        <div className="text-[10px] text-gray-400 mt-0.5 pl-4">{sale.user ? sale.user.email : 'N/A'}</div>
                      </td>

                      <td className="px-6 py-4">
                        {sale.details && sale.details.map((detail) => (
                          <div key={detail.id} className="flex items-center gap-1.5 min-w-0">
                            <BookOpen size={12} className="text-gray-400 shrink-0" />
                            <span className="font-medium text-gray-700 truncate max-w-37.5">{detail.book ? detail.book.title : 'Buku'}</span>
                            <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-1.5 py-0.2 rounded-full">&times;{detail.qty}</span>
                          </div>
                        ))}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap font-bold text-indigo-900">
                        Rp {sale.total.toLocaleString('id-ID')}
                        <div className="mt-1">{getStatusBadge(sale.payment_status)}</div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        {sale.payment_receipt ? (
                          <div className="relative group w-12 h-16 rounded overflow-hidden shadow-sm border border-gray-100 cursor-pointer" onClick={() => setSelectedReceipt(`http://localhost:5000/uploads/${sale.payment_receipt}`)}>
                            <img
                              src={`http://localhost:5000/uploads/${sale.payment_receipt}`}
                              alt="Bukti Transfer"
                              className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition duration-200">
                              <Eye size={12} className="text-white" />
                            </div>
                          </div>
                        ) : (
                          <span className="text-[10px] text-gray-400 italic">Belum di-upload</span>
                        )}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        {sale.payment_status === 'waiting_verification' ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleVerify(sale.id, 'paid')}
                              disabled={verifyingId === sale.id}
                              className="bg-green-500 hover:bg-green-600 text-white p-1.5 rounded-full shadow-sm hover:shadow transition duration-200 cursor-pointer"
                              title="Setujui Pembayaran"
                            >
                              <Check size={14} />
                            </button>
                            <button
                              onClick={() => handleVerify(sale.id, 'rejected')}
                              disabled={verifyingId === sale.id}
                              className="bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full shadow-sm hover:shadow transition duration-200 cursor-pointer"
                              title="Tolak Pembayaran"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ) : (
                          <span className="text-[10px] text-gray-400 font-light">Selesai</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedReceipt && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-1000 p-4 animate-fade-in">
          <div className="bg-white rounded-3xl p-4 max-w-lg w-full relative shadow-2xl space-y-4">
            <button
              onClick={() => setSelectedReceipt(null)}
              className="absolute -top-3 -right-3 bg-red-500 text-white hover:bg-red-600 rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-lg focus:outline-none cursor-pointer"
            >
              &times;
            </button>
            <h3 className="text-xs font-bold uppercase text-indigo-950 tracking-wider">
              Pratinjau Bukti Pembayaran
            </h3>
            <div className="h-100 w-full rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 flex items-center justify-center">
              <img
                src={selectedReceipt}
                alt="Bukti Transfer Preview"
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <div className="text-right">
              <button
                onClick={() => setSelectedReceipt(null)}
                className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-4 py-1.5 rounded-full text-xs font-bold transition focus:outline-none cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default VerifyPayments;
