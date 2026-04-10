import { combineReducers } from "@reduxjs/toolkit";
import catsReducer from "@/features/cats/model/catsSlice";
import favoritesReducer from "@/features/favorites/model/favoritesSlice";

export const rootReducer = combineReducers({
  cats: catsReducer,
  favorites: favoritesReducer,
});
