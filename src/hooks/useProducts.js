import { useState, useEffect, useCallback } from "react";

const BASE_URL = "https://api.escuelajs.co/api/v1/products";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}?limit=20`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError("Gagal memuat produk.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const createProduct = async (payload) => {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Gagal membuat produk");
    const data = await res.json();
    setProducts((prev) => [data, ...prev]);
    return data;
  };

  const updateProduct = async (id, payload) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Gagal mengubah produk");
    const data = await res.json();
    setProducts((prev) => prev.map((p) => (p.id === id ? data : p)));
    return data;
  };

  const deleteProduct = async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Gagal menghapus produk");
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return { products, loading, error, fetchProducts, createProduct, updateProduct, deleteProduct };
}
