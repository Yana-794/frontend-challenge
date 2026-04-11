'use client';

import React, { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchFavorites, removeFromFavorites, syncFavoritesFromLocalStorage } from '../model/favoritesThunks';
import Loader from '@/ui/components/loader/loader';
import { CatGrid } from '@/ui/layout/catGrid/catGrid';
import { CatImage, Favorite } from '@/types/cat.types';

export const FavoriteCats: React.FC = () => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites.items);
  const loading = useAppSelector((state) => state.favorites.loading);

  useEffect(() => {
    dispatch(syncFavoritesFromLocalStorage());
    dispatch(fetchFavorites());
  }, [dispatch]);

  const handleRemoveFromFavorites = useCallback((catId: string) => {
    const favorite = favorites.find((fav: Favorite) => fav.image_id === catId);
    if (favorite) {
      dispatch(removeFromFavorites(favorite.id));
    }
  }, [dispatch, favorites]);

  if (loading) {
    return <Loader />;
  }

  if (favorites.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px' }}>
        <p> У вас пока нет любимых котиков</p>
        <p>Добавьте котиков в избранное на странице &quot;Все котики&quot;</p>
      </div>
    );
  }

  const cats: CatImage[] = favorites
    .map((fav: Favorite) => fav.image)
    .filter((image): image is CatImage => image !== undefined);

  return (
    <CatGrid 
      cats={cats} 
      favorites={favorites} 
      onFavoriteToggle={handleRemoveFromFavorites} 
    />
  );
};