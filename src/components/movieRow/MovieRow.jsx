import { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import MovieCard from '../movieCard/MovieCard';

const MovieRow = ({ title, movies, loading }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ dragFree: true, containScroll: 'trimSnaps' });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (!loading && !movies?.length) return null;

  return (
    <section className="py-4">
      <div className="mb-3 flex items-center justify-between px-6">
        <h2 className="text-lg font-semibold text-cyan-900 dark:text-cyan-100">{title}</h2>
        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label={`Scroll ${title} left`}
            className="rounded-full p-1.5 text-cyan-700 hover:bg-cyan-100 dark:text-cyan-300 dark:hover:bg-cyan-900/40"
          >
            <FiChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label={`Scroll ${title} right`}
            className="rounded-full p-1.5 text-cyan-700 hover:bg-cyan-100 dark:text-cyan-300 dark:hover:bg-cyan-900/40"
          >
            <FiChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="overflow-hidden px-6" ref={emblaRef}>
        <div className="flex gap-4">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="w-36 shrink-0 sm:w-44">
                  <div className="aspect-2/3 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-800" />
                </div>
              ))
            : movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      </div>
    </section>
  );
};

export default MovieRow;
