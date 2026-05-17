import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

// حسابات تجريبية مسبقة
const INITIAL_USERS = [
  {
    id: 1,
    name: "أدمن النظام",
    email: "admin@mada.sa",
    password: "admin123",
    role: "admin",
  },
  {
    id: 2,
    name: "محمد العتيبي",
    email: "user@mada.sa",
    password: "user123",
    role: "user",
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(INITIAL_USERS);

  // استرجاع الجلسة عند تحميل الصفحة
  useEffect(() => {
    const saved = localStorage.getItem("mada_user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = (email, password) => {
    const found = users.find(
      (u) => u.email === email && u.password === password,
    );
    if (!found)
      return { success: false, message: "البريد أو كلمة المرور غير صحيحة" };
    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    localStorage.setItem("mada_user", JSON.stringify(safeUser));
    return { success: true, role: safeUser.role };
  };

  const register = (name, email, password) => {
    if (users.find((u) => u.email === email))
      return { success: false, message: "البريد الإلكتروني مسجّل مسبقاً" };
    const newUser = { id: Date.now(), name, email, password, role: "user" };
    setUsers((prev) => [...prev, newUser]);
    const { password: _, ...safeUser } = newUser;
    setUser(safeUser);
    localStorage.setItem("mada_user", JSON.stringify(safeUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("mada_user");
  };

  return (
    <AuthContext.Provider value={{ user, users, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
