'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import SearchInput from '@/ui/components/form-element/searchInput'
import styles from './Header.module.css'; 
const Header: React.FC = () => {
  const pathname = usePathname(); 

  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <ul className={styles.navMenu}>
          <li>
            <Link 
              href="/all" 
              className={`${styles.navLink} ${pathname === '/all' ? styles.active : ''}`}
            >
              <span>Все котики</span>
            </Link>
          </li>
          <li>
            <Link 
              href="/favorite" 
              className={`${styles.navLink} ${pathname === '/favorite' ? styles.active : ''}`}
            >
              <span>Любимые котики</span>
            </Link>
          </li>
        </ul>
      </div>  
      <div>
        <SearchInput 
          placeholder="Search"
        />
      </div>
    </header>
  );
};

export default Header;