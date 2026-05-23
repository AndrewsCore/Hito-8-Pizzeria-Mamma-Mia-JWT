import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState(null);

  // login consumiendo /api/auth/login
  const login = async (emailInput, password) => {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: emailInput, password }),
    });
    const data = await response.json();
    setToken(data.token);
    setEmail(data.email);
  };

  // register consumiendo /api/auth/register
  const register = async (emailInput, password) => {
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: emailInput, password }),
    });
    const data = await response.json();
    setToken(data.token);
    setEmail(data.email);
  };

  // logout elimina token y email del estado
  const logout = () => {
    setToken(null);
    setEmail(null);
  };

  // obtener perfil del usuario autenticado
  const getProfile = async () => {
    const response = await fetch('http://localhost:5000/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await response.json();
    return data;
  };

  return (
    <UserContext.Provider value={{ token, email, login, register, logout, getProfile }}>
      {children}
    </UserContext.Provider>
  );
};
// eslint-disable-next-line react-refresh/only-export-components
export const useUser = () => useContext(UserContext);