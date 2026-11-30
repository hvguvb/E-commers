import { type FC, type PropsWithChildren,  useState } from "react";
import { AuthContext } from "./AuthContext";

const AuthProvider: FC<PropsWithChildren> = ({ children }) => {
  const [userName, setUserName] = useState<string | null>(localStorage.getItem("username"));
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
  
  const login =(userName : string , token : string | { token?: string })=>{
    const normalizedToken = typeof token === "string" ? token : token?.token ?? ""

    if (!normalizedToken) {
      return
    }

    setUserName(userName)
    setToken(normalizedToken)
    localStorage.setItem("username", userName)
    localStorage.setItem("token", normalizedToken)
  }

  const logout = () => {
    setUserName(null)
    setToken(null)
    localStorage.removeItem("username")
    localStorage.removeItem("token")
  }

  const isAuthenticated = !!userName && !!token

  return (
    <AuthContext.Provider value={{ userName, token , login, logout , isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;