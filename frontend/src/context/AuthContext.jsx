import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkUser = async () => {
    try {
      let supabaseToken = null;
      if (isSupabaseConfigured && supabase) {
        const { data } = await supabase.auth.getSession();
        supabaseToken = data?.session?.access_token || null;
      }

      const res = await api.get('/auth/me', {
        headers: supabaseToken ? { Authorization: `Bearer ${supabaseToken}` } : undefined,
      });
      setUser(res.data);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkUser();
  }, []);

  const login = (userData) => setUser(userData);
  const logout = async () => {
    try {
      if (isSupabaseConfigured && supabase) {
        await supabase.auth.signOut();
      }
    } catch (err) {
      console.error('Supabase signOut failed', err);
    }

    try {
      await api.post('/api/auth/logout');
    } catch (err) {
      try {
        await api.post('/auth/logout');
      } catch (innerErr) {
        console.error('Logout API failed', innerErr);
      }
    }

    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {
      // ignore
    }

    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, checkUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
