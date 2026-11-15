import styles from './NotFound.module.css';

export const NotFound = () => {
  return (
    <div className={styles.notFound}>
        <h1>404 - Strona nie znaleziona</h1>
        <p>Przepraszamy, ale strona, której szukasz, nie istnieje.</p>
    </div>
  );
}