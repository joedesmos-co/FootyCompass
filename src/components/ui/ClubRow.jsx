import EntityRow from './EntityRow.jsx';
import ClubMark from './ClubMark.jsx';

export default function ClubRow({ club, aside, compact = false, showPlayers = true }) {
  if (!club) return null;
  const meta = [club.leagueName, club.country, showPlayers && club.playerCount ? `${club.playerCount} players in coverage` : null]
    .filter(Boolean)
    .join(' · ');
  return (
    <EntityRow
      to={`/clubs/${club.id}`}
      mark={<ClubMark club={club} size={40} />}
      title={club.name}
      meta={meta}
      aside={aside}
      compact={compact}
    />
  );
}
