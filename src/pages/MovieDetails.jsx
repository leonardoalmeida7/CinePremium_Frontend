/**
 * pages/MovieDetails.jsx
 * ---------------------------------------------------------------------------
 * Pagina de detalhes de um titulo (filme ou serie), acessada em
 * /titulo/:id (id = imdbID). Mostra poster, sinopse completa, elenco,
 * avaliacoes e o botao de Favoritar.
 *
 * Regra de negocio pedida no briefing: qualquer visitante pode navegar e
 * ver informacoes, mas para "interagir" (favoritar) precisa estar logado.
 * Se nao estiver, clicar em favoritar abre o AuthModal em vez de fazer a
 * chamada a API.
 * ---------------------------------------------------------------------------
 */
import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { moviesApi, favoritesApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function MovieDetails() {
  const { id } = useParams();
  const { isAuthenticated, openAuthModal } = useAuth();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isFavorite, setIsFavorite] = useState(false);
  const [favLoading, setFavLoading] = useState(false);
  const [favMessage, setFavMessage] = useState('');

  useEffect(() => {
    setLoading(true);
    setError(null);
    moviesApi
      .details(id)
      .then(setMovie)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // Verifica se o titulo ja esta na lista do usuario logado
  const checkFavorite = useCallback(() => {
    if (!isAuthenticated) return;
    favoritesApi
      .list()
      .then((data) => {
        const found = data.favorites.some((f) => f.imdb_id === id);
        setIsFavorite(found);
      })
      .catch(() => {});
  }, [isAuthenticated, id]);

  useEffect(() => {
    checkFavorite();
  }, [checkFavorite]);

  async function toggleFavorite() {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    setFavLoading(true);
    setFavMessage('');
    try {
      if (isFavorite) {
        await favoritesApi.remove(id);
        setIsFavorite(false);
        setFavMessage('Removido da sua lista.');
      } else {
        await favoritesApi.add({
          imdbID: movie.imdbID,
          title: movie.Title,
          poster: movie.Poster,
          year: movie.Year,
          type: movie.Type,
        });
        setIsFavorite(true);
        setFavMessage('Adicionado a sua lista!');
      }
    } catch (err) {
      setFavMessage(err.message);
    } finally {
      setFavLoading(false);
    }
  }

  if (loading) return <div className="pt-32 text-center text-gray-400">Carregando...</div>;
  if (error) return <div className="pt-32 text-center text-red-400">{error}</div>;
  if (!movie) return null;

  const poster =
    movie.Poster && movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://placehold.co/400x600/141414/E50914?text=Sem+Imagem';

  return (
    <div className="pt-28 px-6 md:px-12 pb-20 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        <img src={poster} alt={movie.Title} className="w-full md:w-72 rounded-lg shadow-lg self-start" />

        <div className="flex-1">
          <h1 className="font-display text-4xl md:text-5xl mb-2">{movie.Title}</h1>
          <div className="flex flex-wrap gap-3 text-sm text-gray-300 mb-4">
            <span>{movie.Year}</span>
            <span>·</span>
            <span>{movie.Runtime}</span>
            <span>·</span>
            <span>{movie.Genre}</span>
            {movie.imdbRating && movie.imdbRating !== 'N/A' && (
              <>
                <span>·</span>
                <span className="text-yellow-400 font-semibold">⭐ {movie.imdbRating}/10</span>
              </>
            )}
          </div>

          <button
            onClick={toggleFavorite}
            disabled={favLoading}
            className={`mb-5 flex items-center gap-2 px-5 py-2 rounded-md font-semibold transition disabled:opacity-60 ${
              isFavorite
                ? 'bg-white/20 hover:bg-white/30'
                : 'bg-brand-red hover:bg-brand-redDark'
            }`}
          >
            {isFavorite ? '✓ Na Minha Lista' : '+ Adicionar aos Favoritos'}
          </button>
          {favMessage && <p className="text-sm text-gray-400 -mt-3 mb-4">{favMessage}</p>}

          <p className="text-gray-200 leading-relaxed mb-6">{movie.Plot}</p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
            <div>
              <dt className="text-gray-400">Diretor</dt>
              <dd>{movie.Director}</dd>
            </div>
            <div>
              <dt className="text-gray-400">Elenco</dt>
              <dd>{movie.Actors}</dd>
            </div>
            <div>
              <dt className="text-gray-400">Idioma</dt>
              <dd>{movie.Language}</dd>
            </div>
            <div>
              <dt className="text-gray-400">Premios</dt>
              <dd>{movie.Awards}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
