import { players } from '../../lib/football.js';
import styles from '../../styles/ui.module.css';

export default function PlayerSelect({ value, onChange, label = 'Choose a player', id = 'player-select', includeAny = false, anyLabel = 'Any player' }) {
  const sorted = [...players].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <label className={styles.field} htmlFor={id}>
      <span className={styles.fieldLabel}>{label}</span>
      <select id={id} className={styles.select} value={value || ''} onChange={(event) => onChange(event.target.value)}>
        {includeAny ? <option value="">{anyLabel}</option> : null}
        {!includeAny && !value ? <option value="">Select a player</option> : null}
        {sorted.map((player) => (
          <option key={player.id} value={player.id}>
            {player.name} — {player.nationality || 'nationality not recorded'}
          </option>
        ))}
      </select>
    </label>
  );
}
