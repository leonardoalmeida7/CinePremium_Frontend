/**
 * components/MovieCard.jsx
 * ---------------------------------------------------------------------------
 * Poster individual usado dentro das fileiras (MovieRow) e nas grades de
 * resultado (Busca / Minha Lista). Ao passar o mouse, aumenta levemente
 * (efeito comum em plataformas de streaming) e ao clicar navega para a
 * pagina de detalhes.
 * ---------------------------------------------------------------------------
 */
import { Link } from 'react-router-dom';

const FALLBACK_POSTER =
  'https://placehold.co/300x445/141414/E50914?text=Sem+Imagem';

export default function MovieCard({ item }) {
  // item pode vir tanto do endpoint de busca (Title/Poster/Year/imdbID/Type)
  const poster = item.Poster && item.Poster !== 'N/A' ? item.Poster : FALLBACK_POSTER;

  return (
    <Link
      to={`/titulo/${item.imdbID}`}
      className="group relative shrink-0 w-40 sm:w-48 rounded-md overflow-hidden bg-brand-surface transition-transform duration-300 hover:scale-105 hover:z-10"
    >
      <img
        src={poster}
        alt={item.Title}
        loading="lazy"
        className="w-full h-60 sm:h-72 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-3">
        <p className="font-semibold text-sm line-clamp-2">{item.Title}</p>
        <p className="text-xs text-gray-300">
          {item.Year} · {item.Type === 'series' ? 'Serie' : 'Filme'}
        </p>
      </div>
    </Link>
  );
}
