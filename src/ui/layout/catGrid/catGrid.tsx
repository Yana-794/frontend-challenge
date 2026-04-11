'use client';

import React from 'react';
import { CatCard } from '@/ui/layout/catCard/catCard';
import { CatImage, Favorite } from '@/types/cat.types';
import styles from './CatGrid.module.css';

interface CatGridProps {
  cats: CatImage[];
  favorites: Favorite[];
  onFavoriteToggle: (catId: string, cat: CatImage) => void;
}

export const CatGrid: React.FC<CatGridProps> = ({ cats, favorites, onFavoriteToggle }) => {
  const uniqueCats = React.useMemo(() => {
    const seen = new Set();
    return cats.filter(cat => {
      if (seen.has(cat.id)) {
        return false;
      }
      seen.add(cat.id);
      return true;
    });
  }, [cats]);
  return (
    <div className={styles.gridContainer}>
      <div className={styles.catGrid}>
        {uniqueCats.map((cat, index) => (
          <CatCard
            key={`${cat.id}-${index}`}
            id={cat.id}
            url={cat.url}
            isFavorite={favorites.some(fav => fav.image_id === cat.id)}
            onFavoriteToggle={() => onFavoriteToggle(cat.id, cat)}
            priority={index === 0}
          />
        ))}
      </div>
    </div>
  );
};