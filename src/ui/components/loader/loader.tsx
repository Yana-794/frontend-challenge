'use client';

import React from 'react';
import styles from './Loader.module.css';

interface LoaderProps {
  text?: string;
  showDots?: boolean;
}

const Loader: React.FC<LoaderProps> = ({ 
  text = 'загружаем еще котиков',
  showDots = true 
}) => {
  return (
    <div className={styles.loader}>
      <div className={styles.loaderContent}>
        {showDots && (
            <span className={styles.dots}>
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </span>
          )}
        <span className={styles.loaderText}>
          {text}
          {showDots && (
            <span className={styles.dots}>
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </span>
          )}
        </span>
      </div>
    </div>
  );
};

export default Loader;