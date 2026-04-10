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
  return (
    <div className={styles.gridContainer}>
      <div className={styles.catGrid}>
        {cats.map((cat, index) => (
          <CatCard
            key={cat.id}
            id={cat.id}
            url={cat.url}
            isFavorite={favorites.some(fav => fav.image_id === cat.id)}
            onFavoriteToggle={() => onFavoriteToggle(cat.id, cat)}
            priority={index < 6}
          />
        ))}
      </div>
    </div>
  );
};