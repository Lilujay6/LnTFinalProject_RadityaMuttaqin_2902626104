import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-blue-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to={user?.role === "admin" ? "/admin" : "/products"} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm font-display">TH</span>
            </div>
            <span className="font-display font-bold text-xl text-blue-600">TokoHappy</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {user?.role === "admin" ? (
              <Link to="/admin" className={`font-body font-medium text-sm transition-colors ${isActive("/admin") ? "text-blue-600" : "text-gray-600 hover:text-blue-500"}`}>
                Admin Panel
              </Link>
            ) : (
              <>
                <Link to="/about" className={`font-body font-medium text-sm transition-colors ${isActive("/about") ? "text-blue-600" : "text-gray-600 hover:text-blue-500"}`}>About</Link>
                <Link to="/products" className={`font-body font-medium text-sm transition-colors ${isActive("/products") ? "text-blue-600" : "text-gray-600 hover:text-blue-500"}`}>Products</Link>
                <Link to="/cart" className="relative font-body font-medium text-sm text-gray-600 hover:text-blue-500 transition-colors">
                  🛒 Keranjang
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-3 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                      {totalItems}
                    </span>
                  )}
                </Link>
              </>
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user && (
              <>
                <span className="text-sm text-gray-500 font-body">
                  Hi, <span className="font-semibold text-blue-600">{user.username}</span>
                  <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full capitalize">{user.role}</span>
                </span>
                <button onClick={handleLogout} className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded-full font-body font-medium transition-colors">
                  Logout
                </button>
              </>
            )}
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-blue-50">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-blue-100 py-3 space-y-2">
            {user?.role === "admin" ? (
              <Link to="/admin" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-body text-gray-700 hover:bg-blue-50 rounded-lg">Admin Panel</Link>
            ) : (
              <>
                <Link to="/about" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-body text-gray-700 hover:bg-blue-50 rounded-lg">About</Link>
                <Link to="/products" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-body text-gray-700 hover:bg-blue-50 rounded-lg">Products</Link>
                <Link to="/cart" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-body text-gray-700 hover:bg-blue-50 rounded-lg">🛒 Keranjang ({totalItems})</Link>
              </>
            )}
            <div className="px-4 pt-2 border-t border-blue-100 flex items-center justify-between">
              <span className="text-sm text-gray-500">Hi, <strong>{user?.username}</strong></span>
              <button onClick={handleLogout} className="text-sm bg-blue-500 text-white px-3 py-1 rounded-full">Logout</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
