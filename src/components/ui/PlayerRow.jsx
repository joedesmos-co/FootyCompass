import EntityRow from './EntityRow.jsx';
import PlayerPortrait from './PlayerPortrait.jsx';
import { getClub, getPlayerNationality, roleLabel } from '../../lib/football.js';

export default function PlayerRow({ player, showClub = true, aside, compact = false }) {
  if (!player) return null;
  const club = player.lastClubId ? getClub(player.lastClubId) : null;
  const meta = [
    getPlayerNationality(player),
    roleLabel(player.role),
    showClub ? player.lastClubName || 'Club not recorded' : null,
  ]
    .filter(Boolean)
    .join(' · ');
  return (
    <EntityRow
      to={`/players/${player.id}`}
      mark={<PlayerPortrait player={player} club={club} size="sm" />}
      title={player.name}
      meta={meta}
      aside={aside}
      compact={compact}
    />
  );
}
