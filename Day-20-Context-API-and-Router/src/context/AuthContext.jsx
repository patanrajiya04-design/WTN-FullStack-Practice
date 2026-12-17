import { createContext, useContext, useState } from "react";

// Exercise 4: a user AUTHENTICATION context. These two users are fake, only for practice.
// (A real application checks the password on the server and uses a token, see the Capstone project.)
const USERS = [
  { username: "rajiya", password: "rajiya123", name: "Rajiya Patan", role: "student" },
  { username: "admin", password: "admin123", name: "Administrator", role: "admin" },
];

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("wtn-user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username, password) => {
    const found = USERS.find((u) => u.username === username && u.password === password);
    if (!found) return false;
    const safe = { username: found.username, name: found.name, role: found.role };  // never keep the password
    setUser(safe);
    localStorage.setItem("wtn-user", JSON.stringify(safe));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("wtn-user");
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside <AuthProvider>");
  return value;
}
