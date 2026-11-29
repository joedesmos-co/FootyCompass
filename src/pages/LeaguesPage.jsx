import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import LeagueCard from '../components/football/LeagueCard.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import { clubs, getLeagueClubs, hasClubProfile, leagues, players } from '../lib/football.js';
import styles from '../styles/explore.module.css';

function leagueLeaders(league) {
  return clubs
    .map((club) => {
      const honour = club.honours?.find((item) => item.competition === league.name);
      return honour ? { club, count: honour.count } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);
}

export default function LeaguesPage() {
  return (
    <>
      <Seo
        title="Football leagues — clubs, players and title history"
        description="Explore nine men’s football leagues through the clubs, players and title records in FootyCompass coverage. Context, not live tables."
        path="/explore/leagues"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Football leagues — FootyCompass',
          description: 'League profiles with club coverage and recorded title history.',
          url: 'https://footycompass.com/explore/leagues',
        }}
      />

      <section className={styles.directoryHero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Explore', href: '/explore' }, { label: 'Leagues' }]} />
          <div className={styles.directoryHeroGrid}>
            <div>
              <span className="eyebrow">Explore / leagues</span>
              <h1 className={styles.directoryTitle}>Nine leagues. Different football arguments.</h1>
              <p className={styles.directoryLede}>
                Each league page collects the clubs, players and recorded title history in our dataset. We do not publish live tables, fixtures or results; those need a different data source and a different freshness standard.
              </p>
            </div>
            <div className={styles.directoryCount}>
              <strong>{leagues.length}</strong>
              <span>league profiles</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.directoryBody}>
        <div className="container">
          <div className={styles.leagueGrid}>
            {leagues.map((league) => <LeagueCard key={league.id} league={league} />)}
          </div>

          <div className={styles.leagueTableBlock}>
            <div className={styles.tableHeading}>
              <div>
                <span className="eyebrow">Coverage at a glance</span>
                <h2>Clubs, players and recorded titles</h2>
              </div>
              <p>Counts describe FootyCompass coverage, not the full size of the league. Title counts are season winners recorded in Wikidata.</p>
            </div>
            <div className={styles.leagueTable}>
              <div className={`${styles.leagueTableRow} ${styles.leagueTableHead}`}>
                <span>League</span>
                <span>Country</span>
                <span>Clubs</span>
                <span>Players</span>
                <span>Most recorded titles</span>
              </div>
              {leagues.map((league) => {
                const leaders = leagueLeaders(league);
                return (
                  <div key={league.id} className={styles.leagueTableRow}>
                    <Link to={`/leagues/${league.id}`} className={styles.leagueTableName}>{league.name}</Link>
                    <span>{league.country}</span>
                    <span>{getLeagueClubs(league).length}</span>
                    <span>{league.playerIds?.length || 0}</span>
                    <span className={styles.leagueLeaders}>
                      {leaders.length ? leaders.map(({ club, count }) => (
                        hasClubProfile(club) ? (
                          <Link key={club.id} to={`/clubs/${club.id}`} className={styles.leagueLeader}>
                            <ClubMark club={club} size={22} />
                            <span>{club.name}</span>
                            <strong>{count}</strong>
                          </Link>
                        ) : (
                          <span key={club.id} className={styles.leagueLeader}>
                            <ClubMark club={club} size={22} />
                            <span>{club.name}</span>
                            <strong>{count}</strong>
                          </span>
                        )
                      )) : <span className={styles.muted}>No title record in coverage</span>}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.coverageFooter}>
            <span>{players.length} players in the shared dataset · {clubs.filter((c) => c.playerCount >= 3).length} club profiles</span>
            <Link to="/explore/clubs">Browse clubs instead →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
