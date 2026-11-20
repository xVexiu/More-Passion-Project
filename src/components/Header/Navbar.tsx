import React, { useState, useRef, useEffect } from 'react';
import styles from './Navbar.module.css';
import { NavLink, useLocation } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const navListRef = useRef<HTMLUListElement>(null);
  const [cursor, setCursor] = useState({ left: 0, width: 0, opacity: 0 });

  const updateCursor = () => {
    if (!navListRef.current) return;
    const activeLink = navListRef.current.querySelector<HTMLAnchorElement>(`.${styles.active}`);

    if (activeLink) {
      const navRect = navListRef.current.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      
      const cursorWidth = linkRect.width * 0.5;
      const cursorLeft = linkRect.left - navRect.left + (linkRect.width - cursorWidth) / 2;

      setCursor({
        left: cursorLeft,
        width: cursorWidth,
        opacity: 1,
      });
    }
  };

  useEffect(() => {
    updateCursor();
    window.addEventListener('resize', updateCursor);
    return () => window.removeEventListener('resize', updateCursor);
  }, [location.pathname]);

  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList} ref={navListRef}>
        <li>
        <NavLink 
          to="/" 
          className={({ isActive }) => (isActive ? styles.active : '')}
        >
          Strona Główna
        </NavLink>
      </li>
      <li>
        <NavLink 
          to="/about" 
          className={({ isActive }) => (isActive ? styles.active : '')}
        >
          O Nas
        </NavLink>
      </li>
      <li>
        <NavLink 
          to="/contact" 
          className={({ isActive }) => (isActive ? styles.active : '')}
        >
          Kontakt
        </NavLink>
      </li>

        <span
          className={styles.cursor}
          style={{
            transform: `translateX(${cursor.left}px)`,
            width: `${cursor.width}px`,
            opacity: cursor.opacity,
          }}
          aria-hidden="true"
        />
      </ul>
    </nav>
  );
};

export default Navbar;