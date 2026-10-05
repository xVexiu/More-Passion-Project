import React from 'react';
import styles from './Footer.module.css';

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
        <p>Copyright &copy; {new Date().getFullYear()} by More Passion. All rights reserved.</p>
    </footer>
  );
};

export default Footer;