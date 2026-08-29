import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // Mock login functionality
    if (email && password) {
      setUser({ name: email.split('@')[0], email });
      return true;
    }
    return false;
  };

  const signup = (name, email, password) => {
    // Mock signup functionality
    if (name && email && password) {
      setUser({ name, email });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
