'use client';

import Image from "next/image";
import styles from "./CatCard.module.css";
import { Cat } from 'lucide-react';


interface CatCardProps {
  id: string;
  url: string;
  isFavorite: boolean;
  isHovered?: boolean;
  isAnimating?: boolean;
  hasError?: boolean;
  onFavoriteToggle: (id: string) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  priority?: boolean;
}

export const CatCard: React.FC<CatCardProps> = ({
  id,
  url,
  isFavorite,
  isHovered = false,
  isAnimating = false,
  hasError = false,
  onFavoriteToggle,
  onMouseEnter,
  onMouseLeave,
  priority = false,
}) => {
  if (hasError) {
    return (
      <div
        className={`${styles.card} ${isHovered ? styles.hovered : ""}`}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div className={styles.errorPlaceholder}>
           <Cat color="#0066ff"/>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${styles.card} ${isHovered ? styles.hovered : ""}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className={styles.imageWrapper}>
        <Image
          src={url}
          alt="Котик"
          width={225}
          height={225}
          sizes="225px"
          priority={priority}
          unoptimized={true}
          className={styles.image}
        />
      </div>
      
      <div className={styles.gradientOverlay} />
      
      <button
        className={`${styles.favoriteButton} ${isFavorite ? styles.active : ""} ${isAnimating ? styles.clicked : ""}`}
        onClick={() => onFavoriteToggle(id)}
        aria-label={isFavorite ? "Удалить из избранного" : "Добавить в избранное"}
      >
        <svg viewBox="0 0 24 24" width="40" height="36.7">
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill={isFavorite ? "#ff3a00" : "none"}
            stroke="#ff3a00"
            strokeWidth="2"
          />
        </svg>
      </button>
    </div>
  );
};