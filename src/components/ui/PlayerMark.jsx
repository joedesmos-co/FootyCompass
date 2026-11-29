import { getInitials, getPlayerColors } from '../../data/brand.js';
import styles from '../../styles/brand.module.css';

export default function PlayerMark({ player, club, size = 'md', className = '' }) {
  const colors = getPlayerColors(player, club);
  const initials = getInitials(player?.name || 'Player');
  const role = player?.role || 'MF';
  return (
    <span
      className={`${styles.playerMark} ${styles[`playerMark_${size}`] || ''} ${className}`}
      style={{ '--mark-primary': colors.primary, '--mark-secondary': colors.secondary, '--mark-ink': colors.ink }}
      aria-hidden="true"
    >
      <span className={styles.playerMarkStripe} />
      <span className={styles.playerMarkRing} />
      <span className={styles.playerMarkInitials}>{initials}</span>
      <span className={styles.playerMarkRole}>{role}</span>
    </span>
  );
}
