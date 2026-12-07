import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ClubMark from '../../components/ui/ClubMark.jsx';
import leagues from '../../data/flairLeagueIndex.json';
import clubs from '../../data/flairClubIndex.json';
import styles from './flair.module.css';

function LeagueList() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => leagues.filter((league) => !query || `${league.name} ${league.country}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>League atlas · {leagues.length} supported competitions</span><h1>Follow the competition.</h1></div><p>Actual club membership and recorded historical coverage, never live standings.</p></div><div className={styles.filters}><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a league or country" /><span>{filtered.length} leagues</span></div><div className={styles.hubGrid}>{filtered.map((league) => <Link key={league.id} to={`/design-lab/flair/leagues?id=${league.id}`} className={styles.hubCard}><span>{league.country}</span><strong>{league.name}</strong><p>{league.clubCount} clubs · {league.playerCount} recorded careers</p><small>{league.guideCount} guides · {league.seasonClubCount} clubs with season records</small><b>Open league →</b></Link>)}</div></section>;
}

function LeagueFile({ id }) {
  const league = leagues.find((item) => item.id === id) || leagues[0];
  const leagueClubs = clubs.filter((club) => club.leagueName === league.name).sort((a, b) => b.playerCount - a.playerCount || a.name.localeCompare(b.name));
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>League file · {league.country}</span><h1>{league.name}</h1></div><p>{league.clubCount} clubs and {league.playerCount} recorded career links. Historical coverage is separate from current membership.</p></div><div className={styles.factGrid}><div><span>Clubs</span><strong>{league.clubCount}</strong></div><div><span>Careers</span><strong>{league.playerCount}</strong></div><div><span>Guides</span><strong>{league.guideCount}</strong></div><div><span>Season records</span><strong>{league.seasonClubCount}</strong></div></div><div className={styles.pickGrid}>{leagueClubs.map((club) => <Link key={club.id} to={`/design-lab/flair/clubs?id=${club.id}`} className={styles.pickCard}><ClubMark club={club} size={36} /><strong>{club.name}</strong><span>{club.stadium || club.country || 'Club record'}</span><small>{club.playerCount} careers{club.hasSquad ? ' · verified squad' : ''}</small></Link>)}</div><p className={styles.copy}>Current league membership and historical season records are separate. This page does not claim a live table.</p></section>;
}

export default function FlairLeagues() {
  const [params] = useSearchParams();
  const id = params.get('id') || params.get('league');
  return id ? <LeagueFile id={id} /> : <LeagueList />;
}
