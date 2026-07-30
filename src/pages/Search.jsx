/**
 * pages/Search.jsx
 * ---------------------------------------------------------------------------
 * Pagina de resultados de busca. Le o termo ("q") e o tipo ("type") a partir
 * da query string da URL (ex: /busca?q=batman&type=movie), permitindo
 * compartilhar/favoritar o link da pesquisa.
 * ---------------------------------------------------------------------------
 */
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { moviesApi } from '../services/api';
import MovieCard from '../components/MovieCard';

export default function Search() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const type = searchParams.get('type') || '';

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!q) {
      // Sem termo de busca (ex: veio do link "Filmes"/"Series" da navbar):
      // usamos um termo generico so para popular a grade inicialmente.
      setLoading(true);
      moviesApi
        .search('the', 1, type || undefined)
        .then((data) => setResults(data.results))
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
      return;
    }

    setLoading(true);
    setError(null);
    moviesApi
      .search(q, 1, type || undefined)
      .then((data) => setResults(data.results))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [q, type]);

  return (
    <div className="pt-28 px-6 md:px-12 pb-20">
      <h1 className="text-2xl font-semibold mb-6">
        {q ? `Resultados para "${q}"` : type === 'movie' ? 'Filmes' : type === 'series' ? 'Series' : 'Explorar'}
      </h1>

      {loading && <p className="text-gray-400">Buscando...</p>}
      {error && <p className="text-red-400">{error}</p>}
      {!loading && !error && results.length === 0 && (
        <p className="text-gray-400">Nenhum resultado encontrado.</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {results.map((item) => (
          <MovieCard key={item.imdbID} item={item} />
        ))}
      </div>
    </div>
  );
}
