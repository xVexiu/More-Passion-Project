import React, { useState, useRef, useEffect } from 'react';
import styles from './Navbar.module.css';

export const Navbar: React.FC = () => {
  const [activePath, setActivePath] = useState('/');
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
  }, [activePath]);

  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList} ref={navListRef}>
        <li>
          <a
            href="/"
            className={activePath === '/' ? styles.active : ''}
            onClick={(e) => {
              e.preventDefault();
              setActivePath('/');
            }}
          >
            Strona Główna
          </a>
        </li>
        <li>
          <a
            href="/about"
            className={activePath === '/about' ? styles.active : ''}
            onClick={(e) => {
              e.preventDefault();
              setActivePath('/about');
            }}
          >
            O Nas
          </a>
        </li>
        <li>
          <a
            href="/contact"
            className={activePath === '/contact' ? styles.active : ''}
            onClick={(e) => {
              e.preventDefault();
              setActivePath('/contact');
            }}
          >
            Kontakt
          </a>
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