import { BookOpen, Users, Lightbulb, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <p className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-3">Tentang Kami</p>
          <h1 className="text-3xl md:text-5xl font-black text-indigo-950 tracking-tight mb-6">
            Membuka Jendela Dunia<br />Melalui <span className="text-orange-500">Lembaran Buku</span>
          </h1>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            SmartBook didirikan dengan satu tujuan sederhana: membuat ilmu pengetahuan dan cerita inspiratif lebih mudah diakses oleh siapa saja, di mana saja.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-16 border border-gray-100">
          <div className="md:flex">
            <div className="md:w-1/2 p-8 md:p-12">
              <h2 className="text-2xl font-black text-indigo-950 mb-4">Kisah Perjalanan Kami</h2>
              <div className="space-y-4 text-gray-600 text-xs md:text-sm leading-relaxed">
                <p>
                  Semuanya berawal dari sebuah kecintaan mendalam terhadap buku. Kami menyadari bahwa di era digital yang serba cepat ini, masyarakat mulai kehilangan koneksi dengan kegiatan membaca buku fisik. Akses ke toko buku yang terbatas dan harga yang kadang kurang bersahabat menjadi beberapa alasan utamanya.
                </p>
                <p>
                  Oleh karena itu, pada tahun 2026, lahirlah <strong>SmartBook</strong>. Sebuah platform toko buku online modern yang tidak hanya sekadar menjual buku, tetapi juga membangun komunitas literasi digital. Kami menyeleksi ribuan judul buku dari penerbit lokal hingga internasional untuk memastikan Anda hanya mendapatkan kualitas bacaan terbaik.
                </p>
                <p>
                  Dibangun dengan teknologi web terdepan, SmartBook menghadirkan pengalaman berbelanja buku yang sangat cepat, responsif, dan nyaman. Kami merancang antarmuka yang ramah pengguna agar eksplorasi buku—dari pengembangan diri hingga fiksi—terasa bagaikan berjalan di lorong toko buku favorit Anda.
                </p>
              </div>
            </div>
            <div className="md:w-1/2 bg-indigo-900 relative">
              <img
                src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&h=600&fit=crop"
                alt="Perpustakaan SmartBook"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-linear-to-t from-indigo-950/80 to-transparent flex items-end p-8 md:p-12">
                <div className="text-white">
                  <p className="font-bold text-xl mb-1">Lebih dari sekadar toko</p>
                  <p className="text-indigo-200 text-xs">Kami adalah jembatan menuju wawasan baru.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-black text-indigo-950">Mengapa Memilih SmartBook?</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen size={20} />
              </div>
              <h3 className="font-bold text-indigo-950 text-sm mb-2">Koleksi Terlengkap</h3>
              <p className="text-xs text-gray-500 leading-relaxed">Ribuan judul buku dari puluhan kategori siap memenuhi dahaga ilmu Anda.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck size={20} />
              </div>
              <h3 className="font-bold text-indigo-950 text-sm mb-2">100% Original</h3>
              <p className="text-xs text-gray-500 leading-relaxed">Kami menjamin keaslian setiap lembar buku yang kami kirimkan langsung ke rumah Anda.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={20} />
              </div>
              <h3 className="font-bold text-indigo-950 text-sm mb-2">Layanan Ramah</h3>
              <p className="text-xs text-gray-500 leading-relaxed">Tim dukungan kami siap sedia melayani pertanyaan maupun komplain Anda dengan respons cepat.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb size={20} />
              </div>
              <h3 className="font-bold text-indigo-950 text-sm mb-2">Pengalaman Terbaik</h3>
              <p className="text-xs text-gray-500 leading-relaxed">Platform berteknologi modern yang membuat pencarian buku sangat mudah dan anti-lelet.</p>
            </div>
          </div>
        </div>

        <div className="bg-linear-to-r from-orange-500 to-orange-600 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>

          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-black mb-4">Siap untuk petualangan barumu?</h2>
            <p className="text-orange-100 text-sm mb-8 max-w-xl mx-auto leading-relaxed">
              Jangan biarkan rak bukumu kosong. Mulai eksplorasi dan temukan buku yang akan mengubah cara pandangmu hari ini.
            </p>
            <Link
              to="/books"
              className="inline-block bg-indigo-950 text-white font-bold px-8 py-3.5 rounded-full text-sm hover:bg-indigo-900 hover:shadow-lg transition-all"
            >
              Mulai Telusuri Buku
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;