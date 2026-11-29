import EntityRow from './EntityRow.jsx';
import LeagueMark from './LeagueMark.jsx';

export default function LeagueRow({ league, aside, compact = false }) {
  if (!league) return null;
  const meta = [league.country, `${league.clubIds?.length || 0} clubs in coverage`, `${league.playerIds?.length || 0} players`]
    .filter(Boolean)
    .join(' · ');
  return (
    <EntityRow
      to={`/leagues/${league.id}`}
      mark={<LeagueMark league={league} size={40} />}
      title={league.name}
      meta={meta}
      aside={aside}
      compact={compact}
    />
  );
}
