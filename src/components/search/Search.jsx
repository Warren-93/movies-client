import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../../api/movies';
import MovieCard from '../movieCard/MovieCard';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setMovies([]);
      return;
    }

    let cancelled = false;
    setLoading(true);

    searchMovies(query)
      .then((data) => {
        if (!cancelled) setMovies(data);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="mb-6 text-2xl font-semibold text-cyan-900 dark:text-cyan-100">
        {query ? `Results for "${query}"` : 'Search'}
      </h1>
      {loading ? (
        <div className="flex flex-wrap gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="w-36 sm:w-44">
              <div className="aspect-2/3 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-800" />
            </div>
          ))}
        </div>
      ) : movies.length ? (
        <div className="flex flex-wrap gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="text-neutral-500 dark:text-neutral-400">
          {query ? 'No movies found.' : 'Type something in the search bar to get started.'}
        </p>
      )}
    </div>
  );
};

export default Search;
