/**
 * pages/Home.jsx
 * ---------------------------------------------------------------------------
 * Tela inicial: busca em GET /api/movies/home (que ja devolve o destaque
 * "hero" e todas as fileiras prontas) e renderiza Hero + varios MovieRow.
 * ---------------------------------------------------------------------------
 */
import { useEffect, useState } from 'react';
import { moviesApi } from '../services/api';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    moviesApi
      .home()
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="pt-32 text-center text-gray-400">Carregando catalogo...</div>;
  }

  if (error) {
    return (
      <div className="pt-32 text-center text-red-400 px-6">
        Nao foi possivel carregar o catalogo: {error}
        <br />
        <span className="text-gray-400 text-sm">
          Verifique se a OMDB_API_KEY foi configurada no backend/.env.
        </span>
      </div>
    );
  }

  return (
    <div>
      <Hero movie={data.hero} />
      <div className="mt-8">
        {data.rows.map((row) => (
          <MovieRow key={row.id} title={row.title} items={row.items} />
        ))}
      </div>
    </div>
  );
}
