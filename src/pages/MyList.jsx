/**
 * pages/MyList.jsx
 * ---------------------------------------------------------------------------
 * "Minha Lista": grade com os favoritos do usuario logado. Esta rota e
 * protegida por ProtectedRoute (ver components/ProtectedRoute.jsx), entao
 * so renderiza para quem esta autenticado.
 * ---------------------------------------------------------------------------
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { favoritesApi } from '../services/api';

export default function MyList() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    favoritesApi
      .list()
      .then((data) => setFavorites(data.favorites))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleRemove(imdbId) {
    await favoritesApi.remove(imdbId);
    setFavorites((prev) => prev.filter((f) => f.imdb_id !== imdbId));
  }

  return (
    <div className="pt-28 px-6 md:px-12 pb-20">
      <h1 className="text-3xl font-bold mb-1">Minha Lista</h1>
      <p className="text-gray-400 mb-8">Seus filmes e series favoritos, em um so lugar.</p>

      {loading && <p className="text-gray-400">Carregando...</p>}

      {!loading && favorites.length === 0 && (
        <p className="text-gray-400">
          Voce ainda nao adicionou nada. Explore o catalogo e clique em{' '}
          <span className="text-white">"Adicionar aos Favoritos"</span>.
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {favorites.map((fav) => (
          <div key={fav.imdb_id} className="relative group rounded-md overflow-hidden bg-brand-surface">
            <Link to={`/titulo/${fav.imdb_id}`}>
              <img
                src={
                  fav.poster && fav.poster !== 'N/A'
                    ? fav.poster
                    : 'https://placehold.co/300x445/141414/E50914?text=Sem+Imagem'
                }
                alt={fav.title}
                className="w-full h-60 sm:h-72 object-cover"
              />
            </Link>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3">
              <p className="text-sm font-semibold line-clamp-1">{fav.title}</p>
              <button
                onClick={() => handleRemove(fav.imdb_id)}
                className="text-xs text-red-400 hover:text-red-300 mt-1"
              >
                Remover
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
