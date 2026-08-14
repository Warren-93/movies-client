import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import useMovieDetail from '../../hooks/useMovieDetail';
import { addReview as postReview } from '../../api/movies';
import ReviewForm from '../reviewForm/ReviewForm';

const Reviews = () => {
  const revText = useRef();
  const { tmdbId } = useParams();
  const { movie, loading } = useMovieDetail(tmdbId);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    setReviews(movie?.reviews ?? []);
  }, [movie]);

  const addReview = async (e) => {
    e.preventDefault();
    const rev = revText.current;
    if (!rev.value.trim() || !movie?.imdbId) return;

    try {
      const saved = await postReview(movie.imdbId, rev.value.trim());
      setReviews((prev) => [...prev, saved]);
      rev.value = '';
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <div className="p-10 text-center text-neutral-500 dark:text-neutral-400">Loading...</div>;
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-2 text-2xl font-semibold text-cyan-900 dark:text-cyan-100">{movie?.title}</h1>
      {movie?.overview && (
        <p className="mb-6 text-sm text-neutral-600 dark:text-neutral-400">{movie.overview}</p>
      )}
      <div className="flex flex-col gap-6 sm:flex-row">
        <img src={movie?.poster} alt="" className="h-56 w-38 self-start rounded-lg object-cover shadow-md" />
        <div className="flex flex-1 flex-col gap-6">
          <ReviewForm handleSubmit={addReview} revText={revText} labelText="Write a Review?" />
          <hr className="border-cyan-100 dark:border-cyan-900" />
          <div className="flex flex-col gap-4">
            {reviews.map((r) => (
              <div key={r.id}>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">{r.body}</p>
                <hr className="mt-4 border-cyan-100 dark:border-cyan-900" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
