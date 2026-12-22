import axios from 'axios';
import type { Movie } from '../types/movie';

interface MovieResponse {
  results: Movie[];
}

export async function fetchMovies(
  query: string,
  signal?: AbortSignal,
): Promise<Movie[]> {
  const token = import.meta.env.VITE_TMDB_TOKEN;
  if (!token) throw new Error('Missing VITE_TMDB_TOKEN');

  const { data } = await axios.get<MovieResponse>(
    'https://api.themoviedb.org/3/search/movie',
    {
      params: { query },
      headers: { Authorization: `Bearer ${token}` },
      signal,
    },
  );
  return data.results;
}
