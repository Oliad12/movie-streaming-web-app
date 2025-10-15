import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import {
  fetchPopularMovies,
  fetchNowPlayingMovies,
  fetchUpcomingMovies,
  fetchTopRatedMovies,
  fetchPopularTV,
  fetchAiringTodayTV,
  fetchOnAirTV,
  fetchTopRatedTV,
} from '@/lib/tmdb';

// Movie fetch actions
export const getPopular = createAsyncThunk('media/getPopular', fetchPopularMovies);
export const getNowPlaying = createAsyncThunk('media/getNowPlaying', fetchNowPlayingMovies);
export const getUpcoming = createAsyncThunk('media/getUpcoming', fetchUpcomingMovies);
export const getTopRated = createAsyncThunk('media/getTopRated', fetchTopRatedMovies);

export const fetchMovieById = createAsyncThunk('media/fetchMovieById', async (id) => {
  const res = await axios.get(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US`
  );
  return res.data;
});

// TV fetch actions
export const getPopularTV = createAsyncThunk('media/getPopularTV', fetchPopularTV);
export const getAiringTodayTV = createAsyncThunk('media/getAiringTodayTV', fetchAiringTodayTV);
export const getOnAirTV = createAsyncThunk('media/getOnAirTV', fetchOnAirTV);
export const getTopRatedTV = createAsyncThunk('media/getTopRatedTV', fetchTopRatedTV);

export const fetchTVShowById = createAsyncThunk('media/fetchTVShowById', async (id) => {
  const res = await axios.get(
    `https://api.themoviedb.org/3/tv/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US`
  );
  return res.data;
});

// Featured
export const getFeatured = createAsyncThunk('media/getFeatured', async () => {
  const res = await fetch(
    `https://api.themoviedb.org/3/trending/all/day?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`
  );
  const data = await res.json();
  return data.results[0];
});

// Search
export const searchMedia = createAsyncThunk('media/searchMedia', async ({ query, page = 1, type = 'movie' }) => {
  const res = await axios.get(
    `https://api.themoviedb.org/3/search/${type}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=${page}`
  );
  return {
    results: res.data.results,
    totalPages: res.data.total_pages,
    page: res.data.page,
  };
}
);
export const getTrending = createAsyncThunk('media/getTrending', async () => {
  const res = await axios.get(
    `https://api.themoviedb.org/3/trending/all/day?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}`
  );
  return res.data.results;
});
export const getNewReleases = createAsyncThunk('media/getNewReleases', async () => {
  const res = await axios.get(
    `https://api.themoviedb.org/3/movie/now_playing?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US&page=1`
  );
  return res.data.results;
});

export const getRecommended = createAsyncThunk('media/getRecommended', async () => {
  const res = await axios.get(
    `https://api.themoviedb.org/3/discover/movie?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US&sort_by=popularity.desc&page=2`
  );
  return res.data.results;
});
export const getSimilar = createAsyncThunk(
  'media/getSimilar',
  async ({ id, media_type }) => {
    const res = await axios.get(
      `https://api.themoviedb.org/3/${media_type}/${id}/similar?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US&page=1`
    );
    return res.data.results;
  }
);

const initialState = {
  searchResults: [],
  totalPages: 0,
  currentPage: 1,
  selected: null,
  selectedTV: null,
  featured: null,

  // Movies
  popular: [],
  nowPlaying: [],
  upcoming: [],
  topRated: [],

  // TV Shows
  popularTV: [],
  airingTodayTV: [],
  onAirTV: [],
  topRatedTV: [],

  trending: [],
  newReleases: [],
  recommended: [],
  similar: [],

  loading: false,
  error: null,
};

const mediaSlice = createSlice({
  name: 'media',
  initialState,
  reducers: {
    clearMovie: (state) => {
      state.selected = null;
    },
    clearTV: (state) => {
      state.selectedTV = null;
    },
  },
  extraReducers: (builder) => {
    const setLoading = (state) => {
      state.loading = true;
      state.error = null;
    };
    const setError = (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    };

    // Movies
    builder
      .addCase(getPopular.pending, setLoading)
      .addCase(getPopular.fulfilled, (state, action) => {
        state.popular = action.payload;
        state.loading = false;
      })
      .addCase(getPopular.rejected, setError)

      .addCase(getNowPlaying.pending, setLoading)
      .addCase(getNowPlaying.fulfilled, (state, action) => {
        state.nowPlaying = action.payload;
        state.loading = false;
      })
      .addCase(getNowPlaying.rejected, setError)

      .addCase(getUpcoming.pending, setLoading)
      .addCase(getUpcoming.fulfilled, (state, action) => {
        state.upcoming = action.payload;
        state.loading = false;
      })
      .addCase(getUpcoming.rejected, setError)

      .addCase(getTopRated.pending, setLoading)
      .addCase(getTopRated.fulfilled, (state, action) => {
        state.topRated = action.payload;
        state.loading = false;
      })
      .addCase(getTopRated.rejected, setError)

      .addCase(fetchMovieById.pending, setLoading)
      .addCase(fetchMovieById.fulfilled, (state, action) => {
        state.selected = action.payload; 
        state.loading = false;
      })
      .addCase(fetchMovieById.rejected, setError);

    // TV Shows
    builder
      .addCase(getPopularTV.pending, setLoading)
      .addCase(getPopularTV.fulfilled, (state, action) => {
        state.popularTV = action.payload;
        state.loading = false;
      })
      .addCase(getPopularTV.rejected, setError)

      .addCase(getAiringTodayTV.pending, setLoading)
      .addCase(getAiringTodayTV.fulfilled, (state, action) => {
        state.airingTodayTV = action.payload;
        state.loading = false;
      })
      .addCase(getAiringTodayTV.rejected, setError)

      .addCase(getOnAirTV.pending, setLoading)
      .addCase(getOnAirTV.fulfilled, (state, action) => {
        state.onAirTV = action.payload;
        state.loading = false;
      })
      .addCase(getOnAirTV.rejected, setError)

      .addCase(getTopRatedTV.pending, setLoading)
      .addCase(getTopRatedTV.fulfilled, (state, action) => {
        state.topRatedTV = action.payload;
        state.loading = false;
      })
      .addCase(getTopRatedTV.rejected, setError)

      .addCase(fetchTVShowById.pending, setLoading)
      .addCase(fetchTVShowById.fulfilled, (state, action) => {
        state.selectedTV = action.payload;
        state.loading = false;
      })
      .addCase(fetchTVShowById.rejected, setError);

    // Featured
    builder
      .addCase(getFeatured.pending, setLoading)
      .addCase(getFeatured.fulfilled, (state, action) => {
        state.featured = action.payload;
        state.loading = false;
      })
      .addCase(getFeatured.rejected, setError);

    // Search
    builder
      .addCase(searchMedia.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchMedia.fulfilled, (state, action) => {
        state.searchResults = action.payload.results;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.page;
        state.loading = false;
      })
      .addCase(searchMedia.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
   builder
      .addCase(getTrending.pending, setLoading)
      .addCase(getTrending.fulfilled, (state, action) => {
        state.trending = action.payload;
        state.loading = false;
      })
      .addCase(getTrending.rejected, setError)

      .addCase(getNewReleases.pending, setLoading)
      .addCase(getNewReleases.fulfilled, (state, action) => {
        state.newReleases = action.payload;
        state.loading = false;
      })
       .addCase(getNewReleases.rejected, setError)

      .addCase(getRecommended.pending, setLoading)
      .addCase(getRecommended.fulfilled, (state, action) => {
        state.recommended = action.payload;
        state.loading = false;
      })
      .addCase(getRecommended.rejected, setError)

      .addCase(getSimilar.pending, setLoading)
      .addCase(getSimilar.fulfilled, (state, action) => {
        state.similar = action.payload;
        state.loading = false;
         })
      .addCase(getSimilar.rejected, setError);
  }
});

export const { clearMovie, clearTV } = mediaSlice.actions;
export default mediaSlice.reducer;
