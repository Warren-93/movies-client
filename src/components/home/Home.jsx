import { useEffect, useState } from 'react';
import { getMovieList } from '../../api/movies';
import MovieRow from '../movieRow/MovieRow';

const CATEGORIES = [
  { key: 'now_playing', title: 'Now Playing' },
  { key: 'popular', title: 'Popular' },
  { key: 'upcoming', title: 'Upcoming' },
  { key: 'top_rated', title: 'Top Rated' },
];

const Home = () => {
  const [rows, setRows] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    Promise.allSettled(CATEGORIES.map((c) => getMovieList(c.key))).then((results) => {
      if (cancelled) return;
      const next = {};
      CATEGORIES.forEach((c, i) => {
        next[c.key] = results[i].status === 'fulfilled' ? results[i].value : [];
      });
      setRows(next);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="py-6">
      {CATEGORIES.map((c) => (
        <MovieRow key={c.key} title={c.title} movies={rows[c.key]} loading={loading} />
      ))}
    </div>
  );
};

export default Home;
