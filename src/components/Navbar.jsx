/**
 * components/Navbar.jsx
 * ---------------------------------------------------------------------------
 * Barra de navegacao fixa no topo, reproduzindo o header do design de
 * referencia: logo, links (Home/Filmes/Series/Minha Lista), busca e area
 * do usuario (avatar + menu ou botao de login).
 * ---------------------------------------------------------------------------
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSearchSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/busca?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/90 to-transparent">
      <nav className="flex items-center gap-6 px-6 md:px-12 py-4">
        <Link to="/" className="text-brand-red font-display text-3xl tracking-wider shrink-0">
          CINEPREMIUM
        </Link>

        <div className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-200">
          <Link to="/" className="hover:text-white transition">Home</Link>
          <Link to="/busca?type=movie" className="hover:text-white transition">Filmes</Link>
          <Link to="/busca?type=series" className="hover:text-white transition">Series</Link>
          {isAuthenticated && (
            <Link to="/minha-lista" className="hover:text-white transition">Minha Lista</Link>
          )}
        </div>

        <form onSubmit={handleSearchSubmit} className="ml-auto flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Titulos, pessoas, generos..."
            className="w-40 sm:w-64 bg-black/60 border border-white/20 rounded-md px-3 py-1.5 text-sm placeholder-gray-400 focus:outline-none focus:border-brand-red transition"
          />
        </form>

        {isAuthenticated ? (
          <div className="relative group">
            <button className="w-9 h-9 rounded-md bg-brand-red flex items-center justify-center font-semibold uppercase">
              {user.username.slice(0, 1)}
            </button>
            {/* Menu simples exibido no hover, com opcao de sair */}
            <div className="absolute right-0 mt-2 w-44 bg-brand-surface border border-white/10 rounded-md shadow-lg opacity-0 group-hover:opacity-100 group-hover:visible transition">
              <div className="px-4 py-2 text-xs text-gray-400 border-b border-white/10 truncate">
                {user.email}
              </div>
              <Link to="/minha-lista" className="block px-4 py-2 text-sm hover:bg-white/5">Minha Lista</Link>
              <button
                onClick={logout}
                className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/5"
              >
                Sair
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={openAuthModal}
            className="bg-brand-red hover:bg-brand-redDark transition px-4 py-1.5 rounded-md text-sm font-semibold shrink-0"
          >
            Entrar
          </button>
        )}
      </nav>
    </header>
  );
}
