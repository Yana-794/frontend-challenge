'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import React from 'react';
import styles from './Header.module.css'; 

const Header: React.FC = () => {
  const segment = useSelectedLayoutSegment();
  
  const isAllActive = segment === null || segment === 'all';
  const isFavoriteActive = segment === 'favorite';

  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <ul className={styles.navMenu}>
          <li>
            <Link 
              href="/all" 
              className={`${styles.navLink} ${isAllActive ? styles.active : ''}`}
            >
              <span>Все котики</span>
            </Link>
          </li>
          <li>
            <Link 
              href="/favorite" 
              className={`${styles.navLink} ${isFavoriteActive ? styles.active : ''}`}
            >
              <span>Любимые котики</span>
            </Link>
          </li>
        </ul>
      </div>  
    </header>
  );
};

export default Header;