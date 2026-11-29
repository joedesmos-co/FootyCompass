import { Link } from 'react-router-dom';
import ClubMark from '../ui/ClubMark.jsx';
import { hasClubProfile } from '../../lib/football.js';
import styles from '../../styles/football.module.css';

export default function ClubCard({ club, variant = 'default' }) {
  if (!club) return null;
  const supported = hasClubProfile(club);
  const topHonour = club.honours?.[0];
  const inner = (
    <>
      <div className={styles.clubCardTop}>
        <ClubMark club={club} size={variant === 'feature' ? 84 : 56} />
        <span className={styles.clubCardCount}>{club.playerCount || 0} players</span>
      </div>
      <div className={styles.clubCardBody}>
        <h3 className={styles.clubCardName}>{club.name}</h3>
        <p className={styles.clubCardMeta}>
          {[club.leagueName, club.country].filter(Boolean).join(' · ') || 'League not recorded'}
        </p>
        {topHonour ? (
          <p className={styles.clubCardHonour}>
            {topHonour.count} × {topHonour.competition}
            <span> recorded</span>
          </p>
        ) : (
          <p className={styles.clubCardHonourMuted}>Honours data not recorded</p>
        )}
        {club.stadium || club.foundedYear ? (
          <p className={styles.clubCardDetail}>
            {[club.foundedYear ? `Est. ${club.foundedYear}` : null, club.stadium].filter(Boolean).join(' · ')}
          </p>
        ) : null}
        {supported ? <span className={styles.clubCardCta}>Open profile →</span> : null}
      </div>
    </>
  );
  if (!supported) return <div className={`${styles.clubCard} ${styles.clubCardStatic}`}>{inner}</div>;
  return (
    <Link to={`/clubs/${club.id}`} className={`${styles.clubCard} ${styles[`clubCard_${variant}`] || ''}`}>
      {inner}
    </Link>
  );
}
