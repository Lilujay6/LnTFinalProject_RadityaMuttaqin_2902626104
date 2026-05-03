import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("tokohappy_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username, password) => {
    let role = "member";
    if (username === "admin" && password === "admin") {
      role = "admin";
    }
    const userData = { username, role };
    setUser(userData);
    localStorage.setItem("tokohappy_user", JSON.stringify(userData));
    return role;
  };

  const register = (username, password) => {
    const existing = JSON.parse(localStorage.getItem("tokohappy_users") || "[]");
    const alreadyExists = existing.find((u) => u.username === username);
    if (alreadyExists) return false;
    existing.push({ username, password });
    localStorage.setItem("tokohappy_users", JSON.stringify(existing));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("tokohappy_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
