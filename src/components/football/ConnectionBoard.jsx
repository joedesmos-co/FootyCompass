import { Link } from 'react-router-dom';
import PlayerMark from '../ui/PlayerMark.jsx';
import ClubMark from '../ui/ClubMark.jsx';
import { getClub, hasClubProfile } from '../../lib/football.js';
import styles from '../../styles/football.module.css';

export function ConnectionChain({ player, club, teammate, label = 'Documented overlap' }) {
  if (!player || !club || !teammate) return null;
  return (
    <div className={styles.connectionChain} aria-label={`${player.name}, ${club.name}, ${teammate.name}`}>
      <Link to={`/players/${player.id}`} className={styles.chainNode}>
        <PlayerMark player={player} club={club} size="md" />
        <span>{player.name}</span>
      </Link>
      <span className={styles.chainLink} aria-hidden="true">
        <span className={styles.chainLine} />
        <span className={styles.chainLabel}>with</span>
      </span>
      {hasClubProfile(club) ? <Link to={`/clubs/${club.id}`} className={styles.chainNode}>
        <ClubMark club={club} size={56} />
        <span>{club.name}</span>
      </Link> : <span className={styles.chainNode}><ClubMark club={club} size={56} /><span>{club.name}</span></span>}
      <span className={styles.chainLink} aria-hidden="true">
        <span className={styles.chainLine} />
        <span className={styles.chainLabel}>and</span>
      </span>
      <Link to={`/players/${teammate.id}`} className={styles.chainNode}>
        <PlayerMark player={teammate} club={club} size="md" />
        <span>{teammate.name}</span>
      </Link>
      <span className={styles.chainBadge}>{label}</span>
    </div>
  );
}

export default function ConnectionBoard({ player, teammates = [], shared = [], clubs = [] }) {
  if (!player) return null;
  const topTeammates = teammates.slice(0, 8);
  const topShared = shared.slice(0, 6);
  const topClubs = clubs.slice(0, 8);
  return (
    <div className={styles.connectionBoard}>
      <div className={styles.connectionColumn}>
        <span className={styles.connectionColumnTitle}>Club path</span>
        <ul className={styles.connectionClubList}>
          {topClubs.map((club) => (
            <li key={club.id}>
              {hasClubProfile(club) ? <Link to={`/clubs/${club.id}`} className={styles.connectionClubLink}>
                <ClubMark club={club} size={30} />
                <span>{club.name}</span>
              </Link> : <span className={styles.connectionClubLink}><ClubMark club={club} size={30} /><span>{club.name}</span></span>}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.connectionCenter}>
        <span className={styles.connectionCenterLabel}>Selected player</span>
        <PlayerMark player={player} club={null} size="xl" />
        <h3>{player.name}</h3>
        <p>{player.nationality} · {player.positions?.[0] || 'Footballer'}</p>
        <Link to={`/players/${player.id}`} className={styles.textLink}>Full profile →</Link>
      </div>
      <div className={styles.connectionColumn}>
        <span className={styles.connectionColumnTitle}>Documented overlap</span>
        {topTeammates.length ? (
          <ul className={styles.connectionTeammateList}>
            {topTeammates.map((item) => {
              const club = getClub(item.club?.id || '');
              return (
                <li key={item.player.id}>
                  <Link to={`/players/${item.player.id}`} className={styles.connectionTeammateLink}>
                    <PlayerMark player={item.player} club={club} size="sm" />
                    <span className={styles.connectionTeammateBody}>
                      <span>{item.player.name}</span>
                      <span>{item.clubName} · {item.years}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className={styles.connectionEmpty}>No overlapping senior spells in the current data.</p>
        )}
        {topShared.length ? (
          <>
            <span className={styles.connectionColumnTitle}>Same club, different era</span>
            <ul className={styles.connectionSharedList}>
              {topShared.map((item) => (
                <li key={item.player.id}>
                  <Link to={`/players/${item.player.id}`}>
                    {item.player.name} <span>{item.clubs.slice(0, 2).join(', ')}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </div>
  );
}
