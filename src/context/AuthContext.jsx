import React, { createContext, useState, useEffect } from 'react';
import { login as loginAPI, register as registerAPI, getMe } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      loadUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const loadUser = async () => {
    try {
      const res = await getMe();
      setUser(res.data);
    } catch (error) {
      localStorage.removeItem('token');
      setToken(null);
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    const res = await registerAPI(userData);
    localStorage.setItem('token', res.data.token);
    setToken(res.data.token);
    setUser({ id: res.data.id, name: res.data.name, email: res.data.email });
    return res.data;
  };

  const login = async (userData) => {
    const res = await loginAPI(userData);
    localStorage.setItem('token', res.data.token);
    setToken(res.data.token);
    setUser({ id: res.data.id, name: res.data.name, email: res.data.email });
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};