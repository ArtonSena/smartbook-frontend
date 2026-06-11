import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await api.post('/auth/register', {
        name,
        email,
        password,
        role: 'user' // Default role for customer registration
      });

      setSuccess('Pendaftaran berhasil! Mengarahkan ke halaman login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message || 
        'Terjadi kesalahan saat pendaftaran. Silakan coba email lain.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-tr from-indigo-950 via-slate-900 to-indigo-900 py-12 px-4 sm:px-6 lg:px-8 relative">
      <Link
        to="/"
        className="absolute top-6 left-6 sm:top-8 sm:left-8 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors group bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-full border border-white/10 backdrop-blur-sm shadow-lg"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span>
        Kembali ke Toko
      </Link>

      <div className="max-w-md w-full space-y-8 bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-white/10">
        
        <div className="text-center">
          <Link to="/" className="text-3xl font-black tracking-tight text-orange-500">
            smart<span className="text-white">book</span>
          </Link>
          <h2 className="mt-4 text-2xl font-bold text-white tracking-tight">
            Buat Akun Baru
          </h2>
          <p className="mt-1.5 text-xs text-slate-300">
            Mulai telusuri ribuan buku berkualitas hari ini!
          </p>
        </div>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-slate-200">
                Nama Lengkap
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama Anda"
                className="mt-1 block w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm transition-all"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-200">
                Alamat Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="mt-1 block w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm transition-all"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-slate-200">
                Kata Sandi
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 block w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm transition-all"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-200 text-xs py-2.5 px-4 rounded-xl text-center">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-500/10 border border-green-500/20 text-green-200 text-xs py-2.5 px-4 rounded-xl text-center">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-2.5 px-4 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-600 text-white font-bold text-sm rounded-xl transition duration-300 shadow-md cursor-pointer"
          >
            {loading ? 'Mendaftarkan...' : 'Daftar Sekarang'}
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs text-slate-300">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-orange-400 hover:text-orange-300 font-semibold transition">
              Masuk di Sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
