import styles from '../../styles/ui.module.css';

const LABELS = {
  player: 'PLY',
  club: 'CLB',
  league: 'LGE',
  'club-guide': 'GUI',
  'history-feature': 'HIS',
  'beginner-guide': 'EDU',
  game: 'GAM',
  tool: 'TLS',
  page: 'FCP',
};

export default function TypeMark({ type = 'page' }) {
  return (
    <span className={`${styles.typeMark} ${styles[`typeMark_${type.replace(/-/g, '')}`] || ''}`} aria-hidden="true">
      {LABELS[type] || 'FCP'}
    </span>
  );
}
