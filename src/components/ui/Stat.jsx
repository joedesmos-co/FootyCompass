import styles from '../../styles/ui.module.css';

export default function Stat({ value, label, note, tone = 'dark' }) {
  return (
    <div className={`${styles.stat} ${styles[`stat_${tone}`] || ''}`}>
      <span className={styles.statValue}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
      {note ? <span className={styles.statNote}>{note}</span> : null}
    </div>
  );
}
