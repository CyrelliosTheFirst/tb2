import { createContext, useState, useEffect, useContext } from 'react';
import api from '../lib/axios';


const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on page refresh
  useEffect(() => {
    checkMe()
  }, []);

  const checkMe = async () => {
    try {
      console.log("checkMe started")
      const res = await api.get("/auth/me")
      console.log("res", res)
      setUser(res.data)
    } catch (error) {
      setUser(null)
      console.log("checking if logged in failed", error)
    } finally {
      setLoading(false);
    }
  }

  const register = async (email, password) => {
    try {
      console.log("register start")
      const res = await api.post('/auth/register', { email, password });
      setUser(res.data);
    } catch (error) {
      console.log("register error", error)
    }
  };

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    setUser(res.data);
  };

  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);