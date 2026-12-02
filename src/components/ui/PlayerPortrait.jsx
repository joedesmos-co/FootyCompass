import portraits from '../../data/playerPortraits.json';
import PlayerMark from './PlayerMark.jsx';
import styles from '../../styles/playerPortrait.module.css';

export default function PlayerPortrait({ player, club, size = 'md', shape = 'circle', className = '', alt }) {
  const portrait = player?.id ? portraits.players[player.id] : null;
  const label = alt || (player?.name ? `${player.name} portrait` : 'Player portrait');
  if (portrait?.file) {
    return (
      <img
        className={`${styles.portrait} ${styles[size] || ''} ${shape === 'profile' ? styles.profile : ''} ${className}`}
        src={portrait.file}
        alt={label}
        loading="lazy"
        decoding="async"
        width={portrait.thumbWidth || undefined}
        height={portrait.thumbHeight || undefined}
      />
    );
  }
  return <PlayerMark player={player} club={club} size={size === 'xs' || size === 'sm' ? 'sm' : size === 'profile' ? 'lg' : size} className={className} />;
}
