export { default as favoritesReducer } from './model/favoritesSlice';
export { 
  fetchFavorites, 
  addToFavorites, 
  removeFromFavorites,
  syncFavoritesFromLocalStorage 
} from './model/favoritesThunks';