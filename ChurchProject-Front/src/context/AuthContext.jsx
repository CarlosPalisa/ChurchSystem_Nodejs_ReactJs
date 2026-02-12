import { createContext, useContext, useEffect, useState } from "react";
import { login as loginService } from "../services/authService";
import { saveAuth, clearAuth, getToken, getUser } from "../utils/auth/authStorage";
import { isTokenExpired } from "../utils/auth/jwtUtils";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getUser());
  const [token, setToken] = useState(getToken());
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    if (token && isTokenExpired(token)) {
      logout();
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const data = await loginService(credentials);

    saveAuth(data);
    setUser(data.user);
    setToken(data.token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    clearAuth();
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
  };
 
  // setIsAuthenticated(!!token && !isTokenExpired(token));
  // console.log(isAuthenticated)
  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

