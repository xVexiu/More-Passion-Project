import { useEffect } from 'react';
import styles from './NotFound.module.css';
import { NavLink } from 'react-router';
import animationVideo from './404.mp4';

const sideDecorationSvg = (
    <svg className={styles.rotatedSvg} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
      <path fill="var(--primary-color, #5a25f3)" fillOpacity="1" d="M0,96L24,96C48,96,96,96,144,128C192,160,240,224,288,218.7C336,213,384,139,432,122.7C480,107,528,149,576,170.7C624,192,672,192,720,181.3C768,171,816,149,864,138.7C912,128,960,128,1008,106.7C1056,85,1104,43,1152,32C1200,21,1248,43,1296,53.3C1344,64,1392,64,1416,64L1440,64L1440,320L1416,320C1392,320,1344,320,1296,320C1248,320,1200,320,1152,320C1104,320,1056,320,1008,320C960,320,912,320,864,320C816,320,768,320,720,320C672,320,624,320,576,320C528,320,480,320,432,320C384,320,336,320,288,320C240,320,192,320,144,320C96,320,48,320,24,320L0,320Z"/>
   </svg>
  )

export const NotFound = () => {
    useEffect(() => {
        document.title = 'More Passion - Strona nie znaleziona';
    }, []);

  return (
    <main className={styles.notFoundPage}>
      {/* Left Decorator */}
      <div className={`${styles.decorator} ${styles.left}`}>
        {sideDecorationSvg}
      </div>
      {/* Right Decorator */}
      <div className={`${styles.decorator} ${styles.right}`}>
        {sideDecorationSvg}
      </div>
      {/* Main Content */}
      <div className={styles.notFound}>
        <div className={styles.notFoundAnimation}>
          <video src={animationVideo} autoPlay loop muted playsInline className={styles.videoPlayer}/>
        </div>
        <div className={styles.notFoundText}>
          <h1>404 - Strona nie znaleziona</h1>
          <p>Przepraszamy, ale strona, której szukasz, nie istnieje.</p>
        </div>
        <NavLink to="/" className={styles.homeButton}>
          Powrót do strony głównej
        </NavLink>
      </div>
    </main>
  );
}