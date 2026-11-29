import { Link } from 'react-router-dom';
import { Arrow } from './Button.jsx';
import styles from '../../styles/ui.module.css';

export default function EntityRow({ to, mark, title, meta, aside, onClick, compact = false, trailing = true }) {
  const content = (
    <>
      <span className={styles.rowMark}>{mark}</span>
      <span className={styles.rowBody}>
        <span className={styles.rowTitle}>{title}</span>
        {meta ? <span className={styles.rowMeta}>{meta}</span> : null}
      </span>
      {aside ? <span className={styles.rowAside}>{aside}</span> : null}
      {trailing ? (
        <span className={styles.rowArrow} aria-hidden="true">
          <Arrow />
        </span>
      ) : null}
    </>
  );
  const className = `${styles.entityRow} ${compact ? styles.entityRowCompact : ''}`;
  if (to) {
    return (
      <Link to={to} className={className} onClick={onClick}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  );
}
