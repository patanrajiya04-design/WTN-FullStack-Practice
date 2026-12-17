import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as api from "../api/api.js";
import { setToken, setUnauthorizedHandler } from "../api/http.js";
import { decodeToken } from "./jwt.js";

const AuthContext = createContext(null);
const KEY = "capstone.token";

// How the token is kept (see the README, section "JWT storage"):
//  - in memory (the variable in http.js) while the page is open,
//  - in sessionStorage so a page refresh does not log you out; it disappears when the tab is closed.
// localStorage is NOT used, because it stays on the computer for ever.
function restore() {
  const saved = sessionStorage.getItem(KEY);
  const user = saved && decodeToken(saved);
  if (user && user.expiresAt > Date.now()) { setToken(saved); return { token: saved, user }; }
  sessionStorage.removeItem(KEY);
  return { token: null, user: null };
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(restore);

  const logout = useCallback(() => {
    sessionStorage.removeItem(KEY);
    setToken(null);
    setSession({ token: null, user: null });
  }, []);

  const login = useCallback(async (username, password) => {
    const result = await api.login(username, password);
    const user = decodeToken(result.token);
    sessionStorage.setItem(KEY, result.token);
    setToken(result.token);
    setSession({ token: result.token, user });
    return user;
  }, []);

  useEffect(() => { setUnauthorizedHandler(logout); }, [logout]);

  // log out automatically at the moment the token expires
  useEffect(() => {
    if (!session.user) return undefined;
    const wait = Math.max(0, session.user.expiresAt - Date.now());
    const timer = setTimeout(logout, Math.min(wait, 2 ** 31 - 1));
    return () => clearTimeout(timer);
  }, [session.user, logout]);

  const value = useMemo(() => ({ user: session.user, login, logout }), [session.user, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
export const isStaff = (user) => user && (user.role === "ADMIN" || user.role === "FACULTY");
