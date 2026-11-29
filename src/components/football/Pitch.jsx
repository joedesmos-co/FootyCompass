import { getClub } from '../../lib/football.js';
import { getFormation } from '../../lib/formations.js';
import PlayerMark from '../ui/PlayerMark.jsx';
import styles from '../../styles/football.module.css';

function PitchLines() {
  return (
    <svg className={styles.pitchLines} viewBox="0 0 100 154" preserveAspectRatio="none" aria-hidden="true">
      <rect x="1" y="1" width="98" height="152" fill="none" stroke="currentColor" strokeWidth="0.55" />
      <path d="M1 77h98" stroke="currentColor" strokeWidth="0.55" />
      <circle cx="50" cy="77" r="9.15" fill="none" stroke="currentColor" strokeWidth="0.55" />
      <circle cx="50" cy="77" r="0.7" fill="currentColor" />
      <rect x="20" y="1" width="60" height="16.5" fill="none" stroke="currentColor" strokeWidth="0.55" />
      <rect x="35" y="1" width="30" height="5.5" fill="none" stroke="currentColor" strokeWidth="0.55" />
      <rect x="20" y="136.5" width="60" height="16.5" fill="none" stroke="currentColor" strokeWidth="0.55" />
      <rect x="35" y="147" width="30" height="5.5" fill="none" stroke="currentColor" strokeWidth="0.55" />
      <circle cx="50" cy="11.5" r="0.7" fill="currentColor" />
      <circle cx="50" cy="142.5" r="0.7" fill="currentColor" />
      <path d="M38.5 16.5a11.5 11.5 0 0 0 23 0" fill="none" stroke="currentColor" strokeWidth="0.55" />
      <path d="M38.5 137.5a11.5 11.5 0 0 1 23 0" fill="none" stroke="currentColor" strokeWidth="0.55" />
      <path d="M1 1 4 4M99 1 96 4M1 153 4 150M99 153 96 150" stroke="currentColor" strokeWidth="0.55" />
    </svg>
  );
}

export default function Pitch({ formation = '4-3-3', players = {}, onSlotClick, selectedSlotId = null, interactive = false, compact = false, label = 'Football formation' }) {
  const shape = getFormation(formation);
  return (
    <div className={`${styles.pitch} ${compact ? styles.pitchCompact : ''}`} aria-label={label} role="group">
      <PitchLines />
      {shape.slots.map((slot) => {
        const player = players[slot.id] || null;
        const club = player?.lastClubId ? getClub(player.lastClubId) : null;
        const content = (
          <>
            {player ? (
              <>
                <PlayerMark player={player} club={club} size={compact ? 'sm' : 'md'} />
                <span className={styles.pitchPlayerName}>{player.name}</span>
              </>
            ) : (
              <>
                <span className={styles.pitchEmptyDiamond} aria-hidden="true" />
                <span className={styles.pitchSlotLabel}>{slot.label}</span>
                <span className={styles.pitchSlotRole} data-role={slot.role} aria-hidden="true" />
              </>
            )}
          </>
        );
        const className = `${styles.pitchSlot} ${player ? styles.pitchSlotFilled : styles.pitchSlotEmpty} ${selectedSlotId === slot.id ? styles.pitchSlotSelected : ''}`;
        const style = { '--x': `${slot.x}%`, '--y': `${slot.y}%` };
        if (interactive) {
          return (
            <button
              key={slot.id}
              type="button"
              className={className}
              style={style}
              onClick={() => onSlotClick?.(slot.id)}
              aria-label={player ? `${slot.label}: ${player.name} ${slot.role}. Change player.` : `${slot.label}: select a player`}
              aria-pressed={selectedSlotId === slot.id}
            >
              {content}
            </button>
          );
        }
        return (
          <div key={slot.id} className={className} style={style}>
            {content}
          </div>
        );
      })}
    </div>
  );
}
