/**
 * components/ProtectedRoute.jsx
 * ---------------------------------------------------------------------------
 * Wrapper de rota que so renderiza os "children" se houver usuario logado.
 * Caso contrario, abre o modal de autenticacao e redireciona para a Home.
 * Usado para proteger a rota /minha-lista.
 * ---------------------------------------------------------------------------
 */
import { Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, openAuthModal } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) openAuthModal();
  }, [isAuthenticated, openAuthModal]);

  if (!isAuthenticated) return <Navigate to="/" replace />;
  return children;
}
