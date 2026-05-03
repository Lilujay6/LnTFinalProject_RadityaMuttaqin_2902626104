import React, { useEffect, useRef } from "react";
import Navbar from "../components/Navbar";

const features = [
  { icon: "🚀", title: "Pengiriman Cepat", desc: "Produk sampai di tanganmu dalam hitungan hari dengan jaminan keamanan pengiriman." },
  { icon: "💎", title: "Kualitas Terjamin", desc: "Setiap produk telah melalui seleksi ketat sehingga kamu mendapatkan yang terbaik." },
  { icon: "🔒", title: "Transaksi Aman", desc: "Sistem pembayaran terenkripsi dengan teknologi terkini untuk keamanan datamu." },
  { icon: "🎁", title: "Harga Terbaik", desc: "Nikmati ribuan promo dan diskon eksklusif setiap hari hanya di TokoHappy." },
];

const stats = [
  { value: "50K+", label: "Pelanggan Aktif" },
  { value: "10K+", label: "Produk Tersedia" },
  { value: "99%", label: "Kepuasan Pelanggan" },
  { value: "24/7", label: "Layanan Support" },
];

export default function AboutPage() {
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fadeUp");
            entry.target.classList.remove("opacity-0-init");
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("opacity-0-init");
      observerRef.current.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-sky-50">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-24 text-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-8 left-1/4 w-72 h-72 bg-blue-200 rounded-full opacity-40 blur-3xl animate-float" />
          <div className="absolute bottom-8 right-1/4 w-96 h-96 bg-sky-200 rounded-full opacity-40 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-blue-300 rounded-full opacity-20 blur-2xl animate-float" style={{ animationDelay: "0.8s" }} />
        </div>
        <div className="relative max-w-4xl mx-auto">
          <div className="inline-block bg-blue-100 text-blue-600 text-sm font-body font-semibold px-4 py-1.5 rounded-full mb-6 animate-fadeUp border border-blue-200">
            🛍️ Selamat datang di TokoHappy
          </div>
          <h1 className="font-display font-black text-5xl md:text-7xl text-gray-900 mb-6 animate-fadeUp leading-tight" style={{ animationDelay: "100ms" }}>
            Belanja{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-blue-500">Bahagia</span>
              <span className="absolute bottom-1 left-0 w-full h-4 bg-blue-200 -z-0 rounded-full opacity-60" />
            </span>
            <br />Hati Senang!
          </h1>
          <p className="font-body text-lg md:text-xl text-gray-600 max-w-2xl mx-auto animate-fadeUp leading-relaxed" style={{ animationDelay: "200ms" }}>
            TokoHappy adalah platform e-commerce terpercaya yang menghadirkan ribuan produk berkualitas dengan harga terbaik. Belanja mudah, aman, dan menyenangkan!
          </p>
          <div className="mt-10 animate-fadeUp flex flex-wrap gap-4 justify-center" style={{ animationDelay: "300ms" }}>
            <a href="/products" className="bg-blue-500 hover:bg-blue-600 text-white font-display font-bold px-8 py-4 rounded-2xl transition-all hover:-translate-y-1 shadow-xl shadow-blue-300/50">
              Mulai Belanja →
            </a>
            <a href="#features" className="bg-white hover:bg-blue-50 text-blue-600 font-display font-bold px-8 py-4 rounded-2xl border-2 border-blue-200 transition-all hover:-translate-y-1">
              Pelajari Lebih Lanjut
            </a>
          </div>
        </div>
        <div className="absolute top-16 left-8 text-4xl animate-float opacity-60" style={{ animationDelay: "0.3s" }}>🛒</div>
        <div className="absolute top-32 right-12 text-3xl animate-float opacity-50" style={{ animationDelay: "1s" }}>⭐</div>
        <div className="absolute bottom-16 left-16 text-3xl animate-float opacity-50" style={{ animationDelay: "1.8s" }}>🎉</div>
        <div className="absolute bottom-24 right-8 text-4xl animate-float opacity-60" style={{ animationDelay: "0.6s" }}>💫</div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-sky-500 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center reveal">
                  <div className="font-display font-black text-3xl md:text-4xl text-white mb-2">{stat.value}</div>
                  <div className="font-body text-blue-100 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="font-display font-black text-3xl md:text-4xl text-gray-900 mb-4">Kenapa TokoHappy?</h2>
            <p className="font-body text-gray-500 text-lg max-w-xl mx-auto">Kami hadir untuk memberikan pengalaman belanja terbaik yang pernah kamu rasakan.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="reveal bg-white rounded-3xl p-6 shadow-lg shadow-blue-100/50 hover:shadow-xl hover:shadow-blue-200/60 transition-all hover:-translate-y-2 border border-blue-50" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-5xl mb-4 animate-float" style={{ animationDelay: `${i * 0.4}s` }}>{f.icon}</div>
                <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{f.title}</h3>
                <p className="font-body text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-blue-100/50 reveal">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-10 md:p-14">
                <span className="font-body text-blue-500 font-semibold text-sm uppercase tracking-widest">Cerita Kami</span>
                <h2 className="font-display font-black text-3xl text-gray-900 mt-2 mb-4">Didirikan dengan Penuh Semangat</h2>
                <p className="font-body text-gray-600 leading-relaxed mb-4">TokoHappy lahir dari impian sederhana: membuat belanja online jadi pengalaman yang menyenangkan dan terpercaya bagi semua orang di Indonesia.</p>
                <p className="font-body text-gray-600 leading-relaxed">Dengan tim yang penuh semangat dan teknologi terkini, kami terus berinovasi untuk memberikan layanan terbaik. Kepuasanmu adalah kebahagiaan kami!</p>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center p-12 min-h-48">
                <div className="text-center">
                  <div className="text-8xl animate-float">🏪</div>
                  <p className="font-display font-bold text-white text-xl mt-4">TokoHappy</p>
                  <p className="font-body text-blue-100 text-sm mt-1">Est. 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto reveal">
          <h2 className="font-display font-black text-3xl md:text-4xl text-gray-900 mb-4">Siap Mulai Belanja?</h2>
          <p className="font-body text-gray-500 mb-8">Temukan ribuan produk menarik dengan harga terbaik di TokoHappy!</p>
          <a href="/products" className="inline-block bg-gradient-to-r from-blue-600 to-sky-500 text-white font-display font-bold px-10 py-4 rounded-2xl shadow-xl shadow-blue-300/50 hover:-translate-y-1 transition-all text-lg">
            🛒 Belanja Sekarang
          </a>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center">
        <p className="font-display font-bold text-white text-xl mb-2">TokoHappy</p>
        <p className="font-body text-sm">© 2024 TokoHappy. Dibuat dengan ❤️ untuk Indonesia.</p>
      </footer>
    </div>
  );
}
