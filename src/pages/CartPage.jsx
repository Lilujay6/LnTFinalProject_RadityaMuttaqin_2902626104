import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatCurrency } from "../utils/formatCurrency";

export default function CartPage() {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [successPopup, setSuccessPopup] = useState(null);
  const [form, setForm] = useState({
    username: user?.username || "",
    fullName: "", phone: "", email: "", address: "", bankAccount: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.username) newErrors.username = "Username harus diisi";
    if (!form.fullName) newErrors.fullName = "Nama lengkap harus diisi";
    if (!form.phone) newErrors.phone = "Nomor telepon harus diisi";
    if (!form.email) newErrors.email = "Email harus diisi";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Format email tidak valid";
    if (!form.address) newErrors.address = "Alamat harus diisi";
    if (!form.bankAccount) newErrors.bankAccount = "Nomor rekening harus diisi";
    return newErrors;
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setCheckoutOpen(false);
    setSuccessPopup({ fullName: form.fullName, totalPrice: formatCurrency(totalPrice) });
  };

  const handleSuccessClose = () => {
    clearCart();
    setSuccessPopup(null);
    navigate("/about");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-sky-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fadeUp">
          <h1 className="font-display font-black text-3xl text-gray-900">Keranjangku 🛒</h1>
          <p className="font-body text-gray-500 mt-1">{cart.length} item dalam keranjang</p>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-24 animate-fadeUp">
            <div className="text-8xl mb-6 animate-float">🛒</div>
            <h2 className="font-display font-bold text-2xl text-gray-400 mb-3">Keranjangmu kosong</h2>
            <p className="font-body text-gray-400 mb-8">Yuk tambahkan produk favoritmu!</p>
            <button onClick={() => navigate("/products")} className="bg-blue-500 hover:bg-blue-600 text-white font-display font-bold px-8 py-3 rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-200">
              Lihat Produk →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, i) => (
                <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-blue-50 flex items-center gap-4 animate-slideIn hover:shadow-md transition-shadow" style={{ animationDelay: `${i * 80}ms` }}>
                  <img
                    src={item.images?.[0]?.replace(/[\[\]"]/g, "") || `https://picsum.photos/80/80?random=${item.id}`}
                    alt={item.title}
                    className="w-20 h-20 rounded-xl object-cover flex-shrink-0 border border-gray-100"
                    onError={(e) => { e.target.src = `https://picsum.photos/80/80?random=${item.id}`; }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-body font-semibold text-gray-800 text-sm line-clamp-2">{item.title}</h3>
                    <p className="font-display font-bold text-blue-500 mt-1">{formatCurrency(item.price)}</p>
                    <p className="font-body text-gray-400 text-xs mt-0.5">Jumlah: <span className="font-semibold text-gray-600">{item.qty}</span></p>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0 max-w-[120px]">
                    <p className="font-display font-black text-gray-800 text-sm text-right break-all">{formatCurrency(item.price * item.qty)}</p>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-red-50">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="animate-fadeUp" style={{ animationDelay: "200ms" }}>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-blue-50 sticky top-24">
                <h2 className="font-display font-bold text-gray-800 text-lg mb-4">Ringkasan Pesanan</h2>
                <div className="space-y-2 mb-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-start gap-2 text-sm font-body text-gray-500">
                      <span className="line-clamp-1 flex-1 min-w-0">{item.title} x{item.qty}</span>
                      <span className="flex-shrink-0 text-right">{formatCurrency(item.price * item.qty)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-blue-100 pt-4 mb-6">
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-display font-bold text-gray-800 flex-shrink-0">Total</span>
                    <span className="font-display font-black text-blue-500 text-base text-right break-all">{formatCurrency(totalPrice)}</span>
                  </div>
                </div>
                <button onClick={() => setCheckoutOpen(true)} className="w-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-display font-bold py-3 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-200">
                  Checkout Sekarang →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md my-4 animate-popIn">
            <div className="bg-gradient-to-r from-blue-600 to-sky-500 rounded-t-2xl px-6 py-4 flex items-center justify-between">
              <h2 className="text-white font-display font-bold text-lg">📦 Informasi Pengiriman</h2>
              <button onClick={() => setCheckoutOpen(false)} className="text-white hover:text-blue-200">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleCheckout} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {[
                { name: "username", label: "Username", type: "text", placeholder: "Username akun" },
                { name: "fullName", label: "Nama Lengkap", type: "text", placeholder: "Nama lengkap kamu" },
                { name: "phone", label: "Nomor Telepon", type: "tel", placeholder: "08xxxxxxxxxx" },
                { name: "email", label: "Alamat Email", type: "email", placeholder: "email@example.com" },
                { name: "address", label: "Alamat Rumah", type: "text", placeholder: "Jl. Contoh No. 1, Kota" },
                { name: "bankAccount", label: "Nomor Rekening", type: "text", placeholder: "1234567890" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-body font-medium text-gray-700 mb-1">{field.label}</label>
                  <input type={field.type} name={field.name} value={form[field.name]} onChange={handleChange} placeholder={field.placeholder}
                    className={`w-full border rounded-xl px-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-blue-400 transition ${errors[field.name] ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"}`} />
                  {errors[field.name] && <p className="mt-1 text-xs text-red-500 font-body">{errors[field.name]}</p>}
                </div>
              ))}
              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-body text-gray-600">Total Pembayaran</span>
                  <span className="font-display font-black text-blue-500 text-lg">{formatCurrency(totalPrice)}</span>
                </div>
                <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-display font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-200">
                  Bayar Sekarang →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {successPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8 animate-popIn text-center">
            <div className="text-7xl mb-4 animate-float">🎉</div>
            <h2 className="font-display font-black text-2xl text-gray-900 mb-3">Transaksi Berhasil!</h2>
            <div className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-100">
              <p className="font-body text-gray-700 text-sm leading-relaxed">
                Transaction success by <strong className="text-blue-600">{successPopup.fullName}</strong> with total price{" "}
                <strong className="text-blue-600">{successPopup.totalPrice}</strong>.
              </p>
            </div>
            <button onClick={handleSuccessClose} className="w-full bg-gradient-to-r from-blue-600 to-sky-500 text-white font-display font-bold py-3 rounded-xl shadow-lg shadow-blue-200 hover:-translate-y-0.5 transition-all">
              Kembali ke Beranda ✨
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
