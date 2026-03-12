import axios from "axios";
import type { Movie, MovieResponse } from "../types/movie";

export interface GetAllMoviesResponse {
  page: number;
  perPage: number;
  totalItems: number;
  items: Movie[];
}

const TMDB_KEY = import.meta.env.VITE_TMDB_TOKEN;

export default async function fetchMovies(
  query: string,
): Promise<MovieResponse> {
  const moviesResponse = await axios.get<MovieResponse>(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: {
        query: query,
      },
      headers: {
        Authorization: `Bearer ${TMDB_KEY}`,
      },
    },
  );

  return moviesResponse.data;
}
