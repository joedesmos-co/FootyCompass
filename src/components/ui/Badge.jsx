import styles from '../../styles/ui.module.css';

export default function Badge({ children, tone = 'default', className = '' }) {
  return <span className={`${styles.badge} ${styles[`badge_${tone}`] || ''} ${className}`}>{children}</span>;
}
