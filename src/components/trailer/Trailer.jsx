import { useParams } from 'react-router-dom';
import * as ReactPlayerModule from 'react-player';
import useMovieDetail from '../../hooks/useMovieDetail';
import './Trailer.css';

const ReactPlayer = ReactPlayerModule.default?.default ?? ReactPlayerModule.default;

const Trailer = () => {
  const { tmdbId } = useParams();
  const { movie, loading, error } = useMovieDetail(tmdbId);

  if (loading) {
    return <div className="p-10 text-center text-neutral-500 dark:text-neutral-400">Loading trailer...</div>;
  }

  if (error || !movie?.trailerKey) {
    return (
      <div className="p-10 text-center text-neutral-500 dark:text-neutral-400">
        No trailer available for this movie.
      </div>
    );
  }

  return (
    <div className="react-player-container">
      <ReactPlayer
        controls
        playing
        url={`https://www.youtube.com/watch?v=${movie.trailerKey}`}
        width="100%"
        height="100%"
      />
    </div>
  );
};

export default Trailer;
