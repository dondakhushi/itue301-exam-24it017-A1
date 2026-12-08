import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  function login({ customer: signedInCustomer, token: authToken, role: userRole }) {
    setCustomer(signedInCustomer);
    setToken(authToken);
    setRole(userRole);
  }

  function logout() {
    setCustomer(null);
    setToken(null);
    setRole(null);
  }

  const value = useMemo(
    () => ({ customer, token, role, login, logout }),
    [customer, token, role],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }

  return context;
}
