
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [customer, setCustomer] = useState(
    JSON.parse(localStorage.getItem("customer")) || null
  );

  const login = (data) => {
    localStorage.setItem("token", data.token);

    const user = data.customer;
    localStorage.setItem("customer", JSON.stringify(user));

    setCustomer(user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("customer");
    setCustomer(null);
  };

  return (
    <AuthContext.Provider value={{ customer, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
