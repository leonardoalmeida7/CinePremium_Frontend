/**
 * components/Hero.jsx
 * ---------------------------------------------------------------------------
 * Banner de destaque no topo da Home (equivalente ao "ETERNAL VOYAGE" do
 * design de referencia). Mostra poster de fundo, titulo, sinopse resumida
 * e botoes de acao (Play / Mais informacoes).
 * ---------------------------------------------------------------------------
 */
import { Link } from 'react-router-dom';

export default function Hero({ movie }) {
  if (!movie) return null;

  const backdrop = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null;

  return (
    <section className="relative h-[70vh] min-h-[420px] w-full flex items-end">
      {/* Fundo com leve escurecimento para o texto ficar legivel */}
      <div className="absolute inset-0 -z-10">
        {backdrop && (
          <img src={backdrop} alt="" className="w-full h-full object-cover opacity-30 blur-sm" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/60 to-brand-bg/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
      </div>

      <div className="px-6 md:px-12 pb-14 max-w-2xl">
        <span className="text-xs uppercase tracking-widest text-gray-300">Em destaque</span>
        <h1 className="font-display text-5xl md:text-7xl mt-2 mb-4 leading-none">
          {movie.Title}
        </h1>
        <p className="text-sm md:text-base text-gray-200 line-clamp-3 mb-6">{movie.Plot}</p>

        <div className="flex gap-3">
          <Link
            to={`/titulo/${movie.imdbID}`}
            className="flex items-center gap-2 bg-white text-black font-semibold px-5 py-2 rounded-md hover:bg-gray-200 transition"
          >
            ▶ Assistir
          </Link>
          <Link
            to={`/titulo/${movie.imdbID}`}
            className="flex items-center gap-2 bg-white/20 backdrop-blur px-5 py-2 rounded-md font-semibold hover:bg-white/30 transition"
          >
            ⓘ Mais informacoes
          </Link>
        </div>
      </div>
    </section>
  );
}
