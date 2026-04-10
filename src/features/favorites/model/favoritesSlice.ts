import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Favorite } from '@/types/cat.types';

interface FavoritesState {
  items: Favorite[];
  loading: boolean;
  error: string | null;
}

const initialState: FavoritesState = {
  items: [],
  loading: false,
  error: null,
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    setFavorites: (state, action: PayloadAction<Favorite[]>) => {
      state.items = action.payload;
    },
    addFavorite: (state, action: PayloadAction<Favorite>) => {
      state.items.push(action.payload);
    },
    removeFavorite: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    setFavoritesLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setFavoritesError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setFavorites, addFavorite, removeFavorite, setFavoritesLoading, setFavoritesError } = favoritesSlice.actions;
export default favoritesSlice.reducer;