/**
 * components/MovieRow.jsx
 * ---------------------------------------------------------------------------
 * Fileira horizontal com scroll (as "prateleiras" de conteudo da Home,
 * ex: "Em Alta", "Acao e Aventura"...). Renderiza um MovieCard para cada
 * item retornado pela API.
 * ---------------------------------------------------------------------------
 */
import { useEffect, useRef, useState } from 'react';
import MovieCard from './MovieCard';

export default function MovieRow({ title, items }) {
  const rowRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  if (!items || items.length === 0) return null;

  function updateScrollState() {
    const el = rowRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }

  function scrollRow(direction) {
    const el = rowRef.current;
    if (!el) return;

    el.scrollBy({
      left: direction * el.clientWidth * 0.75,
      behavior: 'smooth',
    });
  }

  useEffect(() => {
    updateScrollState();
    const el = rowRef.current;
    if (!el) return undefined;

    el.addEventListener('scroll', updateScrollState);
    window.addEventListener('resize', updateScrollState);

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [items]);

  return (
    <section className="mb-10 relative">
      <h2 className="text-xl md:text-2xl font-semibold mb-3 px-6 md:px-12">{title}</h2>

      <div className="relative">
        <button
          type="button"
          onClick={() => scrollRow(-1)}
          disabled={!canScrollLeft}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 text-white shadow-lg transition hover:bg-black/70 disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Ver itens anteriores"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div
          ref={rowRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide px-6 md:px-12 pb-2"
        >
          {items.map((item) => (
            <MovieCard key={item.imdbID} item={item} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollRow(1)}
          disabled={!canScrollRight}
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 text-white shadow-lg transition hover:bg-black/70 disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Ver próximos itens"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
