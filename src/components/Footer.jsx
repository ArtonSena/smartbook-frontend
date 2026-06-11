import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
const Footer = () => {
  return (
    <footer className="bg-indigo-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          <div className="space-y-4">
            <Link to="/" className="text-2xl font-black tracking-tight">
              smart<span className="text-orange-500">book</span>
            </Link>
            <p className="text-xs text-indigo-300 leading-relaxed font-light">
              Toko buku online terpercaya dengan ribuan judul pilihan. Buku berkualitas, harga terjangkau, pengiriman cepat.
            </p>
            <h4 className="text-xs font-black uppercase tracking-widest text-orange-400 mb-4">Navigasi</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Beranda', to: '/' },
                { label: 'Semua Buku', to: '/books' },
                { label: 'Pesanan Saya', to: '/my-orders' },
                { label: 'Tentang Kami', to: '/about' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-xs text-indigo-300 hover:text-white hover:translate-x-1 transition-all inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-orange-400 mb-4">Kategori Populer</h4>
            <ul className="space-y-2.5">
              {['Self Improvement', 'Finance', 'Productivity', 'Psychology', 'Fiksi', 'Teknologi'].map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/books?category=${encodeURIComponent(cat)}`}
                    className="text-xs text-indigo-300 hover:text-white hover:translate-x-1 transition-all inline-block"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-orange-400 mb-4">Hubungi Kami</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-xs text-indigo-300">
                <MapPin size={13} className="text-orange-400 shrink-0 mt-0.5" />
                <span>Jl. Mangga 2 No. 5, Bogor , Indonesia</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs text-indigo-300">
                <Phone size={13} className="text-orange-400 shrink-0" />
                <span>+62 877 8792 9288</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs text-indigo-300">
                <Mail size={13} className="text-orange-400 shrink-0" />
                <span>artonsena07@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-[11px] text-indigo-400">
            © 2026 <span className="font-bold text-white">SmartBook</span>. All Rights Reserved.
          </p>
          <div className="flex gap-4 text-[11px] text-indigo-400">
            <a href="#" className="hover:text-white transition">Kebijakan Privasi</a>
            <a href="#" className="hover:text-white transition">Syarat &amp; Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;