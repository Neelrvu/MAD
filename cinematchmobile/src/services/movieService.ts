import axios from 'axios';

const TMDB_API_KEY = '99b0ac237b92a54df3597e4058772d94';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

const tmdb = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
    language: 'en-US',
  },
});

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
}

export const getImageUrl = (path: string | null, size: 'w500' | 'original' = 'w500') => {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
};

export const movieService = {
  getTrending: async (): Promise<Movie[]> => {
    const response = await tmdb.get('/trending/movie/week');
    return response.data.results;
  },

  getPopular: async (): Promise<Movie[]> => {
    const response = await tmdb.get('/movie/popular');
    return response.data.results;
  },

  getTopRated: async (): Promise<Movie[]> => {
    const response = await tmdb.get('/movie/top_rated');
    return response.data.results;
  },

  searchMovies: async (query: string): Promise<Movie[]> => {
    const response = await tmdb.get('/search/movie', {
      params: { query },
    });
    return response.data.results;
  },

  getMovieDetails: async (movieId: number) => {
    const response = await tmdb.get(`/movie/${movieId}`, {
      params: { append_to_response: 'credits,videos,similar' },
    });
    return response.data;
  },

  getMoviesByGenre: async (genreId: number): Promise<Movie[]> => {
    const response = await tmdb.get('/discover/movie', {
      params: { with_genres: genreId },
    });
    return response.data.results;
  },

  // New: Get recommendations for a single movie ID
  getRecommendationsForMovie: async (movieId: number): Promise<Movie[]> => {
    const response = await tmdb.get(`/movie/${movieId}/recommendations`);
    return response.data.results;
  },

  // New: Get combined recommendations based on an array of movie IDs (watch history)
  getCombinedRecommendations: async (movieIds: number[]): Promise<Movie[]> => {
    const allRecs: Record<number, Movie> = {};
    for (const id of movieIds) {
      try {
        const recs = await movieService.getRecommendationsForMovie(id);
        recs.forEach((m) => {
          // Deduplicate by movie ID
          allRecs[m.id] = m;
        });
      } catch (e) {
        console.warn('Failed to fetch recommendations for movieId', id, e);
      }
    }
    // Convert to array and sort by rating descending
    const combined = Object.values(allRecs);
    combined.sort((a, b) => b.vote_average - a.vote_average);
    // Limit to top 20 for UI performance
    return combined.slice(0, 20);
  },
};

export const GENRE_MAP: Record<number, string> = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
  80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
  14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
  9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie',
  53: 'Thriller', 10752: 'War', 37: 'Western',
};
