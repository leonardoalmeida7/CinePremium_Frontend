/**
 * context/AuthContext.jsx
 * ---------------------------------------------------------------------------
 * Contexto global de autenticacao. Guarda o usuario logado e o token JWT,
 * persistindo-os no localStorage para que o login sobreviva a um F5
 * (recarregar a pagina).
 *
 * Qualquer componente da arvore pode chamar useAuth() para saber se ha
 * usuario logado, fazer login/logout ou abrir o modal de autenticacao
 * (usado quando um visitante tenta favoritar algo sem estar logado).
 * ---------------------------------------------------------------------------
 */
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

const TOKEN_KEY = 'cineplatform_token';
const USER_KEY = 'cineplatform_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Controla a visibilidade do modal de login/cadastro chamado a partir de
  // qualquer lugar da aplicacao (ex: botao de favoritar).
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const persistSession = (userData, token) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    setUser(userData);
  };

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authApi.login({ email, password });
      persistSession(data.user, data.token);
      setAuthModalOpen(false);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (username, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authApi.register({ username, email, password });
      persistSession(data.user, data.token);
      setAuthModalOpen(false);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  // Ao montar, valida se o token guardado ainda e valido (ex: nao expirou).
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return;
    authApi.me().catch(() => logout());
  }, [logout]);

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    error,
    login,
    register,
    logout,
    authModalOpen,
    openAuthModal: () => setAuthModalOpen(true),
    closeAuthModal: () => setAuthModalOpen(false),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth precisa ser usado dentro de um AuthProvider');
  return ctx;
}
