"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./CatCard.module.css";

interface CatCardProps {
  id: string;
  url: string;
  isFavorite: boolean;
  onFavoriteToggle: (id: string) => void;
  priority?: boolean;
}

export const CatCard: React.FC<CatCardProps> = ({
  id,
  url,
  isFavorite,
  onFavoriteToggle,
  priority = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsClicked(true);
    onFavoriteToggle(id);
    setTimeout(() => setIsClicked(false), 200);
  };

  return (
    <div
      className={`${styles.card} ${isHovered ? styles.hovered : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.imageWrapper}>
        <Image
          src={url}
          alt="Котик"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={priority}
          className={styles.image}
        />
      </div>
      <button
        className={`${styles.favoriteButton} ${isFavorite ? styles.active : ""} ${isClicked ? styles.clicked : ""}`}
        onClick={handleClick}
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill={isFavorite ? "#ff3a00" : "none"}
          stroke={isFavorite ? "#ff3a00" : "white"}
          strokeWidth="2"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </button>
    </div>
  );
};
