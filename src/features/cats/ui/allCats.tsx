'use client';

import React, { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchCats } from '../model/catsThunks';
import { clearCats } from '../model/catsSlice';
import { addToFavorites, removeFromFavorites, syncFavoritesFromLocalStorage } from '@/features/favorites/model/favoritesThunks';
import Loader from '@/ui/components/loader/loader';
import { CatGrid } from '@/ui/layout/catGrid/catGrid';
import { CatImage, Favorite } from '@/types/cat.types';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';

export const AllCats: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: cats, loading, page, hasMore } = useAppSelector((state) => state.cats);
  const favorites = useAppSelector((state) => state.favorites.items);

  useEffect(() => {
    dispatch(syncFavoritesFromLocalStorage());
    if (cats.length === 0 && !loading) {
      dispatch(fetchCats({ page: 0, limit: 12 }));
    }
  }, [dispatch, cats.length, loading]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      dispatch(fetchCats({ page: page + 1, limit: 12 }));
    }
  }, [dispatch, page, loading, hasMore]);

  const triggerRef = useInfiniteScroll(loadMore, hasMore, loading);

  const handleFavoriteToggle = useCallback((catId: string, cat: CatImage) => {
    const existingFavorite = favorites.find((fav: Favorite) => fav.image_id === catId);
    
    if (existingFavorite) {
      dispatch(removeFromFavorites(existingFavorite.id));
    } else {
      dispatch(addToFavorites({ imageId: catId, catImage: cat }));
    }
  }, [dispatch, favorites]);

  useEffect(() => {
    return () => {
      dispatch(clearCats());
    };
  }, [dispatch]);

  return (
    <>
      <CatGrid 
        cats={cats} 
        favorites={favorites} 
        onFavoriteToggle={handleFavoriteToggle} 
      />
      
      {hasMore && <div ref={triggerRef} style={{ height: '20px', margin: '20px 0' }} />}
      
      {loading && <Loader />}
      
      {!hasMore && cats.length > 0 && (
        <div className="text-center py-8 text-gray-500">
           Вы посмотрели всех котиков!
        </div>
      )}
    </>
  );
};