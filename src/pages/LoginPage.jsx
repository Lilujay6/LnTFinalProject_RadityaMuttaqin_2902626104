import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!username || !password) { setError("Username dan password harus diisi."); return; }
    setLoading(true);
    setTimeout(() => {
      const role = login(username, password);
      setLoading(false);
      if (role === "admin") navigate("/admin");
      else navigate("/products");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-200 rounded-full opacity-30 animate-float" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-sky-200 rounded-full opacity-30 animate-float" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-blue-300 rounded-full opacity-20 animate-float" style={{ animationDelay: "0.8s" }} />
      </div>

      <div className="relative w-full max-w-md">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-blue-200/50 overflow-hidden animate-fadeUp">
          <div className="bg-gradient-to-r from-blue-600 to-sky-500 px-8 py-10 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-popIn">
              <span className="text-3xl">🛍️</span>
            </div>
            <h1 className="font-display font-bold text-3xl text-white mb-1">TokoHappy</h1>
            <p className="text-blue-100 font-body text-sm">Belanja happy, hati senang!</p>
          </div>

          <div className="px-8 py-8">
            <h2 className="font-display font-bold text-xl text-gray-800 mb-6">Masuk ke akunmu</h2>
            {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-600 text-sm font-body px-4 py-3 rounded-xl">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-body font-medium text-gray-700 mb-1.5">Username</label>
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Masukkan username..."
                  className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm font-body focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition" />
              </div>
              <div>
                <label className="block text-sm font-body font-medium text-gray-700 mb-1.5">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Masukkan password..."
                  className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm font-body focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition" />
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-display font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-300/40 hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0">
                {loading ? "Masuk..." : "Masuk →"}
              </button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-sm font-body text-gray-500">
                Belum punya akun?{" "}
                <Link to="/register" className="text-blue-500 font-semibold hover:text-blue-600 transition-colors">Daftar sekarang</Link>
              </p>
            </div>
            <div className="mt-4 p-3 bg-blue-50 rounded-xl">
              <p className="text-xs font-body text-blue-600 text-center">
                💡 Hint: Login sebagai <strong>admin/admin</strong> untuk akses admin panel
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
