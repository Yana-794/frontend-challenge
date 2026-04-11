// features/cats/components/CatCardContainer.tsx - КОНТЕЙНЕР с логикой
'use client';

import { useState } from 'react';
import { CatCard } from '@/ui/layout/catCard/catCard';

interface CatCardContainerProps {
  id: string;
  url: string;
  isFavorite: boolean;
  onFavoriteToggle: (id: string) => void;
  priority?: boolean;
}

export const CatCardContainer: React.FC<CatCardContainerProps> = ({
  id,
  url,
  isFavorite,
  onFavoriteToggle,
  priority,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasError] = useState(false);

  const handleToggle = () => {
    setIsAnimating(true);
    onFavoriteToggle(id);
    setTimeout(() => setIsAnimating(false), 200);
  };

  return (
    <CatCard
      id={id}
      url={url}
      isFavorite={isFavorite}
      isHovered={isHovered}
      isAnimating={isAnimating}
      hasError={hasError}
      onFavoriteToggle={handleToggle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      priority={priority}
    />
  );
};