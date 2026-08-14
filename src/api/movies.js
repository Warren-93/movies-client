import api from './axiosConfig';

export const getMovieList = async (category, page = 1) => {
  const response = await api.get('/api/v1/movies', { params: { category, page } });
  return response.data;
};

export const searchMovies = async (query, page = 1) => {
  const response = await api.get('/api/v1/movies/search', { params: { query, page } });
  return response.data;
};

export const getMovieDetail = async (tmdbId) => {
  const response = await api.get(`/api/v1/movies/${tmdbId}`);
  return response.data;
};

export const addReview = async (imdbId, body) => {
  const response = await api.post('/api/v1/reviews', { imdbId, body });
  return response.data;
};
