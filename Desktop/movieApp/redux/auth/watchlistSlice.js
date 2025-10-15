import { createSlice } from "@reduxjs/toolkit";

// ------------------ Local Storage Helpers ------------------
const loadState = (key) => {
  try {
    const serializedState = localStorage.getItem(key);
    if (!serializedState) return [];
    return JSON.parse(serializedState);
  } catch {
    return [];
  }
};

const saveState = (key, state) => {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {}
};

// ------------------ Initial State ------------------
const initialState = {
  watchlist: loadState("watchlist"),
  favorites: loadState("favorites"),
  history: loadState("history"),
};

// ------------------ Slice ------------------
const mediaSlice = createSlice({
  name: "media",
  initialState,
  reducers: {
    // ---------------------- WATCHLIST ----------------------
    addToWatchlist: (state, action) => {
      const exists = state.watchlist.some(
        (item) =>
          item.id === action.payload.id &&
          item.media_type === action.payload.media_type
      );
      if (!exists) state.watchlist.push(action.payload);
      saveState("watchlist", state.watchlist);
    },
    removeFromWatchlist: (state, action) => {
      state.watchlist = state.watchlist.filter(
        (item) =>
          !(
            item.id === action.payload.id &&
            item.media_type === action.payload.media_type
          )
      );
      
      saveState("watchlist", state.watchlist);
    },

    // ---------------------- FAVORITES ----------------------
    addToFavorites: (state, action) => {
      const exists = state.favorites.some(
        (item) =>
          item.id === action.payload.id &&
          item.media_type === action.payload.media_type
      );
      if (!exists) state.favorites.push(action.payload);
      saveState("favorites", state.favorites);
    },
    removeFromFavorites: (state, action) => {
      state.favorites = state.favorites.filter(
        (item) =>
          !(
            item.id === action.payload.id &&
            item.media_type === action.payload.media_type
          )
      );
      saveState("favorites", state.favorites);
    },

    // ---------------------- HISTORY ----------------------
    addToHistory: (state, action) => {
      const exists = state.history.some(
        (item) =>
          item.id === action.payload.id &&
          item.media_type === action.payload.media_type
      );
      if (!exists) {
        state.history.unshift(action.payload);
        state.history = state.history.slice(0, 50); 
        saveState("history", state.history);
      }
    },
    removeFromHistory: (state, action) => {
      state.history = state.history.filter(
        (item) =>
          !(
            item.id === action.payload.id &&
            item.media_type === action.payload.media_type
          )
      );
      saveState("history", state.history);
    },
    clearHistory: (state) => {
      state.history = [];
      saveState("history", state.history);
    },
  },
});

export const {
  addToWatchlist,
  removeFromWatchlist,
  addToFavorites,
  removeFromFavorites,
  addToHistory,
  removeFromHistory,
  clearHistory,
} = mediaSlice.actions;

export default mediaSlice.reducer;
