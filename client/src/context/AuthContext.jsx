import React from "react";
import * as authService from "../services/auth";

const AuthContext = React.createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = React.useState(null);
  const [token, setToken] = React.useState(() => localStorage.getItem("chatty_token"));
  const [loading, setLoading] = React.useState(true);

  const refreshMe = React.useCallback(async () => {
    try {
      const { user: me } = await authService.me();
      setUser(me);
      return me;
    } catch {
      setUser(null);
      return null;
    }
  }, []);

  React.useEffect(() => {
    (async () => {
      await refreshMe();
      setLoading(false);
    })();
  }, [refreshMe]);

  const login = React.useCallback(async ({ email, password }) => {
    const { user: u, accessToken } = await authService.login({ email, password });
    if (accessToken) {
      localStorage.setItem("chatty_token", accessToken);
      setToken(accessToken);
    }
    setUser(u);
    return u;
  }, []);

  const signup = React.useCallback(async ({ name, email, password }) => {
    const { user: u, accessToken } = await authService.signup({ name, email, password });
    if (accessToken) {
      localStorage.setItem("chatty_token", accessToken);
      setToken(accessToken);
    }
    setUser(u);
    return u;
  }, []);

  const logout = React.useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      localStorage.removeItem("chatty_token");
      setToken(null);
      setUser(null);
    }
  }, []);

  const value = React.useMemo(
    () => ({ user, token, loading, login, signup, logout, refreshMe }),
    [user, token, loading, login, signup, logout, refreshMe]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

