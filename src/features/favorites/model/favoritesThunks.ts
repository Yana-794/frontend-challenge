import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL, API_KEY } from "@/constants/api";
import { CatImage, Favorite } from "@/types/cat.types";
import {
  addFavorite,
  removeFavorite,
  setFavorites,
  setFavoritesLoading,
  setFavoritesError,
} from "./favoritesSlice";

// загрузкa favorites из API
export const fetchFavorites = createAsyncThunk(
  "favorites/fetchFavorites",
  async (_, { dispatch, rejectWithValue }) => {
    dispatch(setFavoritesLoading(true));

    try {
      const response = await fetch(`${API_BASE_URL}/favourites`, {
        headers: {
          "x-api-key": API_KEY || "",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch favorites");
      }

      const data: Favorite[] = await response.json();
      dispatch(setFavorites(data));
      return data;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      dispatch(setFavoritesError(errorMessage));
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setFavoritesLoading(false));
    }
  },
);

//  добавлениe в favorites
export const addToFavorites = createAsyncThunk(
  "favorites/addToFavorites",
  async (
    { imageId, catImage }: { imageId: string; catImage: CatImage },
    { dispatch, getState, rejectWithValue },
  ) => {
    try {
      const response = await fetch(`${API_BASE_URL}/favourites`, {
        method: "POST",
        headers: {
          "x-api-key": API_KEY || "",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image_id: imageId,  sub_id: "your-user-id" }),
        
      });

      if (!response.ok) {
        throw new Error("Failed to add to favorites");
      }

      const data = await response.json();
      const newFavorite: Favorite = {
        id: data.id,
        image_id: imageId,
        user_id: "",
        image: catImage,
      };

      dispatch(addFavorite(newFavorite));

      const state = getState() as { favorites: { items: Favorite[] } };
      localStorage.setItem("favorites", JSON.stringify(state.favorites.items));

      return newFavorite;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      return rejectWithValue(errorMessage);
    }
  },
);

// удалениe из favorites
export const removeFromFavorites = createAsyncThunk(
  "favorites/removeFromFavorites",
  async (favoriteId: number, { dispatch, getState, rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/favourites/${favoriteId}`, {
        method: "DELETE",
        headers: {
          "x-api-key": API_KEY || "",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to remove from favorites");
      }

      dispatch(removeFavorite(favoriteId));

      const state = getState() as { favorites: { items: Favorite[] } };
      localStorage.setItem("favorites", JSON.stringify(state.favorites.items));

      return favoriteId;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      return rejectWithValue(errorMessage);
    }
  },
);

//  синхронизация с localStorage
export const syncFavoritesFromLocalStorage = createAsyncThunk(
  "favorites/syncFromLocalStorage",
  async (_, { dispatch }) => {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      try {
        const parsed: Favorite[] = JSON.parse(saved);
        dispatch(setFavorites(parsed));
      } catch {
        console.error("Failed to parse favorites from localStorage");
      }
    }
  },
);
