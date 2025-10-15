const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/';


export const fetchNowPlayingMovies = async () => {
  const res = await fetch(`${BASE_URL}/movie/now_playing?api_key=${TMDB_API_KEY}`);
  if (!res.ok) throw new Error('Failed to fetch now playing movies');
  const data = await res.json();
  return data.results;
};

export const fetchUpcomingMovies = async () => {
  const res = await fetch(`${BASE_URL}/movie/upcoming?api_key=${TMDB_API_KEY}`);
  if (!res.ok) throw new Error('Failed to fetch upcoming movies');
  const data = await res.json();
  return data.results;
};

export const fetchTopRatedMovies = async () => {
  const res = await fetch(`${BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}`);
  if (!res.ok) throw new Error('Failed to fetch top rated movies');
  const data = await res.json();
  return data.results;
};
export const fetchPopularMovies = async () => {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}`);
  if (!res.ok) throw new Error('Failed to fetch popular movies');
  const data = await res.json();
  return data.results;
};

export const fetchMovieById = async (id) => {
  const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}`);
  if (!res.ok) throw new Error('Failed to fetch movie by ID');
  const data = await res.json();
  return data;
};

export const fetchPopularTV = async () => {
  const res = await fetch(`${BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}&language=en-US`);
  if (!res.ok) throw new Error('Failed to fetch popular TV shows');
  const data = await res.json();
  return data.results;
};

export const fetchAiringTodayTV = async () => {
  const res = await fetch(`${BASE_URL}/tv/airing_today?api_key=${TMDB_API_KEY}&language=en-US`);
  if (!res.ok) throw new Error('Failed to fetch airing today TV shows');
  const data = await res.json();
  return data.results;
};

export const fetchOnAirTV = async () => {
  const res = await fetch(`${BASE_URL}/tv/on_the_air?api_key=${TMDB_API_KEY}&language=en-US`);
  if (!res.ok) throw new Error('Failed to fetch on TV shows');
  const data = await res.json();
  return data.results;
};

export const fetchTopRatedTV = async () => {
  const res = await fetch(`${BASE_URL}/tv/top_rated?api_key=${TMDB_API_KEY}&language=en-US`);
  if (!res.ok) throw new Error('Failed to fetch top rated TV shows');
  const data = await res.json();
  return data.results;
};

export const fetchTVShowById = async (id) => {
  const res = await fetch(`https://api.themoviedb.org/3/tv/${id}?api_key=${TMDB_API_KEY}&language=en-US`);
  if (!res.ok) throw new Error('Failed to fetch TV show');
  return await res.json();
};

export const fetchMovieVideos = async (id) => {
  const res = await fetch(`${BASE_URL}/movie/${id}/videos?api_key=${TMDB_API_KEY}&language=en-US`);
  if (!res.ok) throw new Error('Failed to fetch videos');
  const data = await res.json();
  return data.results;
};

export const searchMovies = async (query) => {
  const res = await fetch(`${BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${query}`);
  if (!res.ok) throw new Error('Failed to search movies');
  const data = await res.json();
  return data.results;
};

export const getImageUrl = (path, size = 'w500') => {
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

