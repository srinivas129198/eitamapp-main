import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const USERS = [
  { id: 0, name: "Admin User", email: "admin@eitam.dev", password: "admin123", role: "admin", avatar: "AD" },
  { id: 1, name: "Arjun Mehta", email: "arjun@eitam.dev", password: "emp123", role: "employee", avatar: "AM" },
  { id: 2, name: "Priya Sharma", email: "priya@eitam.dev", password: "emp123", role: "employee", avatar: "PS" },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const login = (email, password) => {
    const found = USERS.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...safeUser } = found;
      setUser(safeUser);
      setError("");
      return true;
    } else {
      setError("Invalid email or password.");
      return false;
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, error, setError }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
