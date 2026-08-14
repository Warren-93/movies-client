import { Link } from 'react-router-dom';
import { FiFilm, FiPlayCircle } from 'react-icons/fi';

const MovieCard = ({ movie }) => (
  <div className="w-36 shrink-0 sm:w-44">
    <div className="relative">
      <Link
        to={`/movie/${movie.id}/reviews`}
        className="block aspect-2/3 overflow-hidden rounded-lg bg-neutral-200 dark:bg-neutral-800"
      >
        {movie.poster ? (
          <img src={movie.poster} alt={movie.title} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-400 dark:text-neutral-600">
            <FiFilm className="h-8 w-8" />
          </div>
        )}
      </Link>
      <Link
        to={`/movie/${movie.id}/trailer`}
        aria-label={`Play trailer for ${movie.title}`}
        className="absolute right-2 bottom-2 rounded-full bg-black/60 p-1.5 text-white transition-colors hover:bg-black/80"
      >
        <FiPlayCircle className="h-5 w-5" />
      </Link>
    </div>
    <p className="mt-2 truncate text-sm font-medium text-neutral-800 dark:text-neutral-200">{movie.title}</p>
  </div>
);

export default MovieCard;
