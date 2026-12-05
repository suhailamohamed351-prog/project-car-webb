import { createContext, useContext, useState } from "react";
import { api } from "../services/api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("autovex_user")); } catch { return null; } });
  async function login(email, password) {
    const data = await api("/auth/login", { method:"POST", body:JSON.stringify({email,password}) });
    localStorage.setItem("autovex_token", data.token); localStorage.setItem("autovex_user", JSON.stringify(data.user)); setUser(data.user); return data.user;
  }
  async function register(name, email, password) {
    const data = await api("/auth/register", { method:"POST", body:JSON.stringify({name,email,password}) });
    localStorage.setItem("autovex_token", data.token); localStorage.setItem("autovex_user", JSON.stringify(data.user)); setUser(data.user); return data.user;
  }
  function logout() { localStorage.removeItem("autovex_token"); localStorage.removeItem("autovex_user"); setUser(null); }
  return <AuthContext.Provider value={{user,login,register,logout}}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
