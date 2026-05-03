import React, { useState } from "react";
import Navbar from "../components/Navbar";
import ProductModal from "../components/ProductModal";
import { useProducts } from "../hooks/useProducts";
import { formatCurrency } from "../utils/formatCurrency";

export default function AdminPage() {
  const { products, loading, error, createProduct, updateProduct, deleteProduct } = useProducts();
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAdd = () => { setEditData(null); setModalOpen(true); };
  const handleEdit = (product) => { setEditData(product); setModalOpen(true); };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      showToast("Produk berhasil dihapus!", "success");
    } catch {
      showToast("Gagal menghapus produk.", "error");
    }
    setDeleteConfirm(null);
  };

  const handleSubmit = async (payload) => {
    if (editData) {
      await updateProduct(editData.id, payload);
      showToast("Produk berhasil diupdate!", "success");
    } else {
      await createProduct(payload);
      showToast("Produk berhasil ditambahkan!", "success");
    }
  };

  const filtered = products.filter((p) => p.title?.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {toast && (
        <div className={`fixed top-20 right-4 z-50 px-6 py-3 rounded-2xl shadow-2xl font-body text-sm font-medium animate-popIn ${toast.type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>
          {toast.type === "success" ? "✅" : "❌"} {toast.msg}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fadeUp">
          <h1 className="font-display font-black text-3xl text-gray-900">Admin Panel 🛠️</h1>
          <p className="font-body text-gray-500 mt-1">Kelola semua produk TokoHappy di sini</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6 animate-fadeUp" style={{ animationDelay: "100ms" }}>
          <div className="flex-1 relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Cari produk..."
              className="w-full border border-gray-200 bg-white rounded-xl pl-10 pr-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
          </div>
          <button onClick={handleAdd} className="bg-blue-500 hover:bg-blue-600 text-white font-display font-bold px-6 py-2.5 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-200 flex items-center gap-2 text-sm">
            <span>+</span> Tambah Produk
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Produk", value: products.length, icon: "📦", color: "from-blue-500 to-sky-400" },
            { label: "Hasil Pencarian", value: filtered.length, icon: "🔍", color: "from-indigo-500 to-blue-400" },
            { label: "Kategori", value: [...new Set(products.map(p => p.category?.name).filter(Boolean))].length, icon: "🏷️", color: "from-sky-500 to-cyan-400" },
          ].map((s, i) => (
            <div key={i} className={`bg-gradient-to-r ${s.color} rounded-2xl p-4 text-white animate-fadeUp`} style={{ animationDelay: `${(i + 2) * 100}ms` }}>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <div className="font-display font-bold text-2xl">{s.value}</div>
                  <div className="font-body text-sm opacity-90">{s.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="font-body text-gray-500">Memuat produk...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500 font-body">{error}</div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fadeUp" style={{ animationDelay: "400ms" }}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-50 border-b border-blue-100">
                    <th className="text-left px-6 py-4 font-display font-bold text-gray-700 text-sm">Produk</th>
                    <th className="text-left px-6 py-4 font-display font-bold text-gray-700 text-sm">Kategori</th>
                    <th className="text-left px-6 py-4 font-display font-bold text-gray-700 text-sm">Harga</th>
                    <th className="text-right px-6 py-4 font-display font-bold text-gray-700 text-sm">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={4} className="text-center py-12 text-gray-400 font-body">Tidak ada produk ditemukan.</td></tr>
                  ) : filtered.map((product) => (
                    <tr key={product.id} className="border-b border-gray-50 hover:bg-blue-50/40 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.images?.[0]?.replace(/[\[\]"]/g, "") || "https://picsum.photos/40/40"}
                            alt={product.title}
                            className="w-12 h-12 rounded-xl object-cover border border-gray-100 flex-shrink-0"
                            onError={(e) => { e.target.src = `https://picsum.photos/40/40?random=${product.id}`; }}
                          />
                          <div>
                            <p className="font-body font-semibold text-gray-800 text-sm line-clamp-1">{product.title}</p>
                            <p className="font-body text-gray-400 text-xs line-clamp-1 mt-0.5">{product.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-100 text-blue-700 text-xs font-body font-medium px-2.5 py-1 rounded-full">
                          {product.category?.name || "Uncategorized"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-display font-bold text-gray-800">{formatCurrency(product.price)}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => handleEdit(product)} className="bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-body font-medium px-3 py-1.5 rounded-lg transition-colors">Edit</button>
                          <button onClick={() => setDeleteConfirm(product)} className="bg-red-50 hover:bg-red-100 text-red-600 text-xs font-body font-medium px-3 py-1.5 rounded-lg transition-colors">Hapus</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <ProductModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialData={editData} />

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-popIn text-center">
            <div className="text-5xl mb-4">🗑️</div>
            <h3 className="font-display font-bold text-xl text-gray-800 mb-2">Hapus Produk?</h3>
            <p className="font-body text-gray-500 text-sm mb-6">Yakin ingin menghapus <strong>"{deleteConfirm.title}"</strong>? Tindakan ini tidak bisa dibatalkan.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 border border-gray-200 text-gray-600 font-body py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm">Batal</button>
              <button onClick={() => handleDelete(deleteConfirm.id)} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-body font-medium py-2.5 rounded-xl transition-colors text-sm">Ya, Hapus!</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
