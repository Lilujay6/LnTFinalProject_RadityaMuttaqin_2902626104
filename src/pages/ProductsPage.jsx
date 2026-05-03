import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useProducts } from "../hooks/useProducts";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatCurrency";

export default function ProductsPage() {
  const { products, loading, error } = useProducts();
  const { addToCart } = useCart();
  const [quantities, setQuantities] = useState({});
  const [toast, setToast] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const handleQtyChange = (id, val) => {
    const num = parseInt(val) || 0;
    setQuantities((prev) => ({ ...prev, [id]: num }));
  };

  const handleAddToCart = (product) => {
    const qty = quantities[product.id] || 0;
    if (qty <= 0) { showToast("Jumlah harus lebih dari 0!", "error"); return; }
    addToCart(product, qty);
    setQuantities((prev) => ({ ...prev, [product.id]: 0 }));
    showToast(`"${product.title}" ditambahkan ke keranjang! 🛒`, "success");
  };

  const categories = ["all", ...new Set(products.map((p) => p.category?.name).filter(Boolean))];
  const filtered = products
    .filter((p) => selectedCategory === "all" || p.category?.name === selectedCategory)
    .filter((p) => p.title?.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-sky-50">
      <Navbar />

      {toast && (
        <div className={`fixed top-20 right-4 z-50 px-6 py-3 rounded-2xl shadow-2xl font-body text-sm font-medium animate-popIn max-w-xs ${toast.type === "success" ? "bg-blue-500 text-white" : "bg-red-500 text-white"}`}>
          {toast.msg}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fadeUp">
          <h1 className="font-display font-black text-3xl text-gray-900">Produk Kami 🛍️</h1>
          <p className="font-body text-gray-500 mt-1">Temukan produk impianmu dengan harga terbaik</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fadeUp" style={{ animationDelay: "100ms" }}>
          <div className="flex-1 relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Cari produk..."
              className="w-full border border-gray-200 bg-white rounded-xl pl-10 pr-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
          </div>
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-200 bg-white rounded-xl px-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-blue-400 transition">
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat === "all" ? "Semua Kategori" : cat}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="font-body text-gray-500">Memuat produk...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500 font-body">{error}</div>
        ) : (
          <>
            <p className="font-body text-sm text-gray-500 mb-4">{filtered.length} produk ditemukan</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product, i) => (
                <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1 border border-blue-50 animate-fadeUp" style={{ animationDelay: `${(i % 8) * 50}ms` }}>
                  <div className="relative overflow-hidden h-48 bg-blue-50">
                    <img
                      src={product.images?.[0]?.replace(/[\[\]"]/g, "") || `https://picsum.photos/400/300?random=${product.id}`}
                      alt={product.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      onError={(e) => { e.target.src = `https://picsum.photos/400/300?random=${product.id}`; }}
                    />
                    <div className="absolute top-3 right-3 bg-blue-500 text-white text-xs font-body font-bold px-2.5 py-1 rounded-full">
                      {product.category?.name || "Produk"}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-bold text-gray-800 text-sm line-clamp-2 mb-1 leading-tight">{product.title}</h3>
                    <p className="font-body text-gray-400 text-xs line-clamp-2 mb-3">{product.description}</p>
                    <p className="font-display font-black text-blue-500 text-lg mb-3">{formatCurrency(product.price)}</p>
                    <div className="flex gap-2 items-center">
                      <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                        <button onClick={() => handleQtyChange(product.id, Math.max(0, (quantities[product.id] || 0) - 1))} className="px-3 py-2 text-gray-500 hover:bg-blue-50 transition-colors font-bold text-lg">−</button>
                        <input type="number" value={quantities[product.id] || 0} onChange={(e) => handleQtyChange(product.id, e.target.value)} min="0" className="w-12 text-center text-sm font-body font-medium py-2 focus:outline-none" />
                        <button onClick={() => handleQtyChange(product.id, (quantities[product.id] || 0) + 1)} className="px-3 py-2 text-gray-500 hover:bg-blue-50 transition-colors font-bold text-lg">+</button>
                      </div>
                      <button onClick={() => handleAddToCart(product)} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-body font-semibold text-sm py-2 rounded-xl transition-all hover:-translate-y-0.5">
                        + Keranjang
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <p className="font-display font-bold text-gray-400 text-xl">Produk tidak ditemukan</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
