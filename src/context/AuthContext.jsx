import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const API_URL =
  import.meta.env?.VITE_API_BASE_URL || "http://localhost:5000/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("mada_user");
    const savedToken = localStorage.getItem("mada_token");
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        return { success: false, message: data.message || "فشل تسجيل الدخول" };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem("mada_user", JSON.stringify(data.user));
      localStorage.setItem("mada_token", data.token);

      return { success: true, role: data.user.role };
    } catch (error) {
      return { success: false, message: "خطأ في الاتصال بالخادم" };
    }
  };

  const register = async (name, email, password, extraData = {}) => {
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, ...extraData }),
      });
      const data = await res.json();

      if (!res.ok) {
        return { success: false, message: data.message || "فشل إنشاء الحساب" };
      }

      if (data.user?.role === "doctor" && !data.user?.isApproved) {
        return { success: true, pendingApproval: true, message: data.message };
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem("mada_user", JSON.stringify(data.user));
      localStorage.setItem("mada_token", data.token);

      return { success: true };
    } catch (error) {
      return { success: false, message: "خطأ في الاتصال بالخادم" };
    }
  };


  const authFetch = async (url, options = {}) => {
    const savedToken = token || localStorage.getItem("mada_token");
    const headers = {
      "Content-Type": "application/json",
      ...options.headers,
      Authorization: `Bearer ${savedToken}`,
    };

    return fetch(url, { ...options, headers });
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("mada_user");
    localStorage.removeItem("mada_token");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, register, logout, authFetch, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
