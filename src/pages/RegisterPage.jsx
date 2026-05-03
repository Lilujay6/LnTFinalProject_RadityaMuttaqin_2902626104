import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const [form, setForm] = useState({ username: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.username || !form.password || !form.confirm) { setError("Semua field harus diisi."); return; }
    if (form.password !== form.confirm) { setError("Password dan konfirmasi password tidak sama."); return; }
    if (form.password.length < 4) { setError("Password minimal 4 karakter."); return; }
    setLoading(true);
    setTimeout(() => {
      const ok = register(form.username, form.password);
      setLoading(false);
      if (!ok) setError("Username sudah terdaftar. Coba username lain.");
      else { setSuccess(true); setTimeout(() => navigate("/login"), 1500); }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-sky-200 rounded-full opacity-30 animate-float" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-blue-200 rounded-full opacity-30 animate-float" style={{ animationDelay: "1.2s" }} />
      </div>

      <div className="relative w-full max-w-md">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-blue-200/50 overflow-hidden animate-fadeUp">
          <div className="bg-gradient-to-r from-sky-500 to-blue-600 px-8 py-10 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-popIn">
              <span className="text-3xl">✨</span>
            </div>
            <h1 className="font-display font-bold text-3xl text-white mb-1">Bergabung!</h1>
            <p className="text-blue-100 font-body text-sm">Buat akun TokoHappy-mu sekarang</p>
          </div>

          <div className="px-8 py-8">
            <h2 className="font-display font-bold text-xl text-gray-800 mb-6">Daftar Akun Baru</h2>
            {success && (
              <div className="mb-4 bg-green-50 border border-green-200 text-green-700 text-sm font-body px-4 py-3 rounded-xl text-center animate-popIn">
                ✅ Registrasi berhasil! Mengarahkan ke halaman login...
              </div>
            )}
            {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-600 text-sm font-body px-4 py-3 rounded-xl">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { name: "username", label: "Username", type: "text", placeholder: "Pilih username unikmu..." },
                { name: "password", label: "Password", type: "password", placeholder: "Buat password yang kuat..." },
                { name: "confirm", label: "Konfirmasi Password", type: "password", placeholder: "Ulangi password..." },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-body font-medium text-gray-700 mb-1.5">{field.label}</label>
                  <input type={field.type} name={field.name} value={form[field.name]} onChange={handleChange} placeholder={field.placeholder}
                    className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm font-body focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition" />
                </div>
              ))}
              <button type="submit" disabled={loading || success}
                className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-display font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-300/40 hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0">
                {loading ? "Mendaftarkan..." : "Daftar Sekarang →"}
              </button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-sm font-body text-gray-500">
                Sudah punya akun?{" "}
                <Link to="/login" className="text-blue-500 font-semibold hover:text-blue-600 transition-colors">Masuk di sini</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
