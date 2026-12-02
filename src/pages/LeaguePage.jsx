import { Link, useParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import LeagueMark from '../components/ui/LeagueMark.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { getLeague, getLeagueClubs, getLeaguePlayers, hasClubProfile, roleLabel } from '../lib/football.js';
import { leagueEditorial } from '../content/articles.js';
import styles from '../styles/league.module.css';

export default function LeaguePage() {
  const { id } = useParams();
  const league = getLeague(id);
  if (!league) return <NotFoundPage />;

  const editorial = leagueEditorial[league.id];
  const clubs = getLeagueClubs(league).filter(hasClubProfile);
  const players = getLeaguePlayers(league).slice(0, 12);
  const titleLeaders = clubs
    .map((club) => {
      const honour = club.honours?.find((item) => item.competition === league.name);
      return honour ? { club, honour } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.honour.count - a.honour.count);

  return (
    <>
      <Seo
        title={`${league.name} — clubs, players and history`}
        description={`Explore the ${league.name}: ${clubs.length} club profiles, players in coverage, recorded title history and league context.`}
        path={`/leagues/${league.id}`}
        type="profile"
      />

      <div className={styles.page}>
        <div className="container">
          <div className={styles.shell}>
            <nav className={styles.crumbs} aria-label="Breadcrumb"><Link to="/explore/leagues">Leagues</Link><span aria-hidden="true">/</span><span>{league.name}</span></nav>

            <header className={styles.hero}>
              <div className={styles.heroIdentity}>
                <LeagueMark league={league} size={92} />
                <div>
                  <h1>{league.name}</h1>
                  <p>{league.country} · {clubs.length} club profiles · {league.playerIds?.length || 0} players in coverage</p>
                  <p className={styles.dek}>{editorial?.dek || `${league.name} is represented through the clubs and players in the FootyCompass dataset.`}</p>
                </div>
              </div>
              <aside className={styles.leaderCard}>
                <span className={styles.kicker}>Recorded title leaders</span>
                {titleLeaders.slice(0, 3).map(({ club, honour }) => (
                  <div key={club.id} className={styles.leaderRow}><ClubMark club={club} size={28} /><span>{club.name}</span><strong>{honour.count}</strong></div>
                ))}
                {!titleLeaders.length ? <p>No title record in coverage.</p> : null}
              </aside>
            </header>

            <section className={styles.introGrid}>
              <div>
                <span className={styles.kicker}>The league</span>
                <h2>Context before the table.</h2>
                {(editorial?.intro || []).map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
              </div>
              <aside className={styles.watchCard}>
                <span className={styles.kicker}>What to watch</span>
                <ul>{(editorial?.watchFor || ['Club coverage, title history and the players whose careers pass through the league.']).map((item) => <li key={item}>{item}</li>)}</ul>
                {editorial?.source ? <a href={editorial.source} target="_blank" rel="noreferrer">League context source ↗</a> : null}
              </aside>
            </section>

            <section className={styles.section}>
              <div className={styles.sectionHead}><h2>Clubs in coverage</h2><span>{clubs.length} profiles</span></div>
              <div className={styles.clubGrid}>
                {clubs.map((club) => (
                  <Link key={club.id} to={`/clubs/${club.id}`} className={styles.clubCard}>
                    <ClubMark club={club} size={44} />
                    <span><strong>{club.name}</strong><small>{club.stadium || 'Ground not recorded'} · {club.playerCount} players</small></span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </section>

            <section className={styles.section}>
              <div className={styles.sectionHead}><h2>Recorded title history</h2><span>Season winners in the dataset</span></div>
              {titleLeaders.length ? (
                <div className={styles.titleTable}>
                  {titleLeaders.map(({ club, honour }, index) => (
                    <div key={club.id} className={styles.titleRow}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <ClubMark club={club} size={26} />
                      <span>{club.name}</span>
                      <span>{honour.count} titles</span>
                      <span>{(honour.seasons || []).slice(0, 3).map((season) => season.label).join(' · ')}</span>
                    </div>
                  ))}
                </div>
              ) : <p className={styles.note}>No league winners are recorded for this competition in our coverage.</p>}
              <p className={styles.note}>Counts are based on season winners recorded in Wikidata. They may lag the official record.</p>
            </section>

            <section className={styles.section}>
              <div className={styles.sectionHead}><h2>Players in coverage</h2><Link to="/explore/players">All players →</Link></div>
              <div className={styles.playerList}>
                {players.map((player) => (
                  <Link key={player.id} to={`/players/${player.id}`} className={styles.playerRow}>
                    <span><strong>{player.name}</strong><small>{roleLabel(player.role)} · {player.nationality}</small></span>
                    <span>{player.lastClubName || 'Club not recorded'}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
              {league.playerIds?.length > players.length ? <p className={styles.note}>Showing {players.length} of {league.playerIds.length} players. Browse the full player directory for the rest.</p> : null}
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
