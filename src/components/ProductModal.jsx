import React, { useState, useEffect } from "react";

export default function ProductModal({ isOpen, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState({
    title: "", price: "", description: "",
    categoryId: 1,
    images: ["https://picsum.photos/640/480?random=1"],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        price: initialData.price || "",
        description: initialData.description || "",
        categoryId: initialData.category?.id || 1,
        images: initialData.images || ["https://picsum.photos/640/480?random=1"],
      });
    } else {
      setForm({ title: "", price: "", description: "", categoryId: 1, images: ["https://picsum.photos/640/480?random=1"] });
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit({
        title: form.title,
        price: Number(form.price),
        description: form.description,
        categoryId: Number(form.categoryId),
        images: form.images,
      });
      onClose();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-popIn">
        <div className="bg-blue-500 rounded-t-2xl px-6 py-4 flex items-center justify-between">
          <h2 className="text-white font-display font-bold text-lg">
            {initialData ? "✏️ Edit Product" : "➕ Tambah Product"}
          </h2>
          <button onClick={onClose} className="text-white hover:text-blue-200 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-body font-medium text-gray-700 mb-1">Nama Produk</label>
            <input type="text" name="title" value={form.title} onChange={handleChange} required placeholder="Masukkan nama produk..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
          </div>
          <div>
            <label className="block text-sm font-body font-medium text-gray-700 mb-1">Harga (Rp)</label>
            <input type="number" name="price" value={form.price} onChange={handleChange} required min="0" placeholder="Contoh: 150000"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
          </div>
          <div>
            <label className="block text-sm font-body font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea name="description" value={form.description} onChange={handleChange} required rows={3} placeholder="Deskripsi produk..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none" />
          </div>
          <div>
            <label className="block text-sm font-body font-medium text-gray-700 mb-1">Category ID</label>
            <select name="categoryId" value={form.categoryId} onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-body focus:outline-none focus:ring-2 focus:ring-blue-400 transition">
              <option value={1}>Clothes</option>
              <option value={2}>Electronics</option>
              <option value={3}>Furniture</option>
              <option value={4}>Shoes</option>
              <option value={5}>Miscellaneous</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 border border-gray-200 text-gray-600 font-body font-medium py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm">
              Batal
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-body font-medium py-2.5 rounded-xl transition-colors text-sm disabled:opacity-60">
              {loading ? "Menyimpan..." : initialData ? "Update" : "Tambah"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
