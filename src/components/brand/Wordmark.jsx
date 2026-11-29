import { Link } from 'react-router-dom';
import CompassMark from './CompassMark.jsx';
import styles from '../../styles/brand.module.css';

export default function Wordmark({ size = 30, footer = false, className = '', onClick }) {
  return (
    <Link
      to="/"
      className={`${styles.wordmark} ${footer ? styles.wordmarkFooter : ''} ${className}`}
      onClick={onClick}
      aria-label="FootyCompass home"
    >
      <CompassMark size={size} title={null} />
      <span className={styles.wordmarkText}>
        <span className={styles.wordmarkFooty}>Footy</span>
        <span className={styles.wordmarkCompass}>Compass</span>
      </span>
    </Link>
  );
}
