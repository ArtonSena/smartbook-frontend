import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Clipboard, Upload, Eye, CheckCircle2, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import api from '../services/api';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [uploadingId, setUploadingId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Check login
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/sales/my-orders');
      setOrders(response.data);
    } catch (err) {
      setError('Gagal memuat pesanan Anda. Pastikan Anda sudah login.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setUploadError('');
    setUploadSuccess('');
  };

  const handleUploadReceipt = async (orderId) => {
    if (!selectedFile) {
      setUploadError('Pilih file bukti transfer terlebih dahulu.');
      return;
    }

    const formData = new FormData();
    formData.append('payment_receipt', selectedFile);

    setUploadingId(orderId);
    setUploadError('');
    setUploadSuccess('');

    try {
      await api.put(`/sales/${orderId}/receipt`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setUploadSuccess('Bukti transfer berhasil diunggah! Status pesanan berubah menjadi menunggu verifikasi.');
      setSelectedFile(null);
      // reload orders
      setTimeout(() => {
        fetchOrders();
        setUploadSuccess('');
      }, 2000);
    } catch (err) {
      setUploadError(err.response?.data?.message || 'Gagal mengunggah file. Coba periksa format/ukuran file.');
    } finally {
      setUploadingId(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return (
          <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide flex items-center gap-1 w-fit">
            <AlertCircle size={10} />
            <span>Belum Bayar</span>
          </span>
        );
      case 'waiting_verification':
        return (
          <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide flex items-center gap-1 w-fit">
            <RefreshCw size={10} className="animate-spin" />
            <span>Menunggu Verifikasi</span>
          </span>
        );
      case 'paid':
        return (
          <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide flex items-center gap-1 w-fit">
            <CheckCircle2 size={10} />
            <span>Lunas / Sukses</span>
          </span>
        );
      case 'rejected':
        return (
          <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide flex items-center gap-1 w-fit">
            <XCircle size={10} />
            <span>Ditolak Admin</span>
          </span>
        );
      default:
        return (
          <span className="bg-gray-100 text-gray-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide flex items-center gap-1 w-fit">
            <span>{status}</span>
          </span>
        );
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-2xl font-black text-indigo-950 tracking-tight">
            Pelacakan & Status Pesanan
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Pantau status verifikasi pembayaran buku Anda secara langsung.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-md p-6 mb-8 text-left space-y-4">
          <h2 className="text-sm font-bold text-indigo-950 uppercase tracking-wider">
            Petunjuk Pembayaran Transfer Bank
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed font-light">
            Silakan lakukan transfer sesuai total belanja pesanan Anda ke rekening resmi SmartBook berikut:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-3">
              <span className="text-2xl font-black text-blue-600">BCA</span>
              <div>
                <p className="text-[10px] text-gray-400 font-semibold uppercase">Nomor Rekening</p>
                <p className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                  <span>8830-1928-33</span>
                  <button onClick={() => navigator.clipboard.writeText('8830192833')} title="Salin" className="text-gray-400 hover:text-indigo-950 cursor-pointer">
                    <Clipboard size={12} />
                  </button>
                </p>
                <p className="text-[10px] text-gray-500 font-light">a.n. PT SmartBook Media</p>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-3">
              <span className="text-2xl font-black text-orange-600">MANDIRI</span>
              <div>
                <p className="text-[10px] text-gray-400 font-semibold uppercase">Nomor Rekening</p>
                <p className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                  <span>142-00-5555-223</span>
                  <button onClick={() => navigator.clipboard.writeText('142005555223')} title="Salin" className="text-gray-400 hover:text-indigo-950 cursor-pointer">
                    <Clipboard size={12} />
                  </button>
                </p>
                <p className="text-[10px] text-gray-500 font-light">a.n. PT SmartBook Media</p>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500 font-semibold text-xs">
            Memuat daftar pesanan...
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-700 p-4 rounded-2xl text-xs text-center font-bold">
            {error}
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center shadow">
            <span className="text-4xl block mb-3">📭</span>
            <h3 className="text-sm font-bold text-indigo-950">Belum ada pesanan</h3>
            <p className="text-xs text-gray-400 mt-1 mb-4">Anda belum membeli buku apa pun.</p>
            <button
              onClick={() => navigate('/books')}
              className="bg-orange-500 text-white text-xs font-bold px-6 py-2 rounded-full hover:bg-orange-600 transition"
            >
              Mulai Belanja Buku
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const dateObj = new Date(order.sales_date);
              const formattedDate = dateObj.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden p-6 space-y-4 hover:shadow-md transition duration-300 text-left"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-3 border-b border-gray-50">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-orange-500 block">ID Transaksi: #{order.id}</span>
                      <span className="text-[11px] text-gray-400 font-light mt-0.5">{formattedDate}</span>
                    </div>
                    {getStatusBadge(order.payment_status)}
                  </div>

                  <div className="space-y-3">
                    {order.details && order.details.map((detail) => (
                      <div key={detail.id} className="flex gap-4 items-center">
                        <div className="w-12 h-16 rounded overflow-hidden shadow-inner shrink-0 bg-gray-50">
                          <img
                            src={detail.book && detail.book.cover_image && detail.book.cover_image.startsWith('http') ? detail.book.cover_image : `http://localhost:5000/uploads/${detail.book ? detail.book.cover_image : ''}`}
                            alt={detail.book ? detail.book.title : 'Buku'}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=100&h=140&fit=crop";
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-indigo-950 truncate">
                            {detail.book ? detail.book.title : 'Buku'}
                          </h4>
                          <p className="text-[10px] text-gray-400 mt-0.5">
                            Harga: Rp {Number(detail.price).toLocaleString('id-ID')} &times; {detail.qty} pcs
                          </p>
                        </div>
                        <span className="text-xs font-black text-indigo-900">
                          Rp {Number(detail.subtotal).toLocaleString('id-ID')}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 pt-3 border-t border-gray-50">
                    <div className="text-left">
                      <span className="text-[10px] text-gray-400 block uppercase font-bold">Total Pembayaran</span>
                      <span className="text-sm font-black text-indigo-950">
                        Rp {Number(order.total).toLocaleString('id-ID')}
                      </span>
                    </div>

                    {(order.payment_status === 'pending' || order.payment_status === 'rejected') && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="text-xs text-gray-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-orange-50 file:text-orange-600 hover:file:bg-orange-100 cursor-pointer"
                          />
                          <button
                            onClick={() => handleUploadReceipt(order.id)}
                            disabled={uploadingId === order.id}
                            className="bg-indigo-950 hover:bg-indigo-900 disabled:bg-gray-400 text-white font-bold text-[11px] px-4 py-2 rounded-full flex items-center gap-1 cursor-pointer"
                          >
                            <Upload size={12} />
                            <span>{uploadingId === order.id ? 'Mengunggah...' : 'Kirim Bukti'}</span>
                          </button>
                        </div>

                        {uploadError && (
                          <p className="text-red-500 text-[10px] font-bold">{uploadError}</p>
                        )}
                        {uploadSuccess && (
                          <p className="text-green-500 text-[10px] font-bold">{uploadSuccess}</p>
                        )}
                      </div>
                    )}

                    {order.payment_status === 'waiting_verification' && (
                      <div className="flex items-center gap-1.5 text-xs text-indigo-950 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-2xl">
                        <Eye size={14} className="text-indigo-600" />
                        <span className="font-semibold text-[11px]">Bukti Pembayaran Terkirim</span>
                      </div>
                    )}

                    {order.payment_status === 'paid' && (
                      <div className="text-green-600 bg-green-50 border border-green-100 px-4 py-2 rounded-2xl text-[11px] font-bold flex items-center gap-1">
                        <CheckCircle2 size={14} />
                        <span>Pembayaran Terverifikasi</span>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

export default MyOrders;
