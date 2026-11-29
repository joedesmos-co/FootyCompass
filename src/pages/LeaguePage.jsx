import { Link, useParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Badge from '../components/ui/Badge.jsx';
import LeagueMark from '../components/ui/LeagueMark.jsx';
import ClubCard from '../components/football/ClubCard.jsx';
import PlayerRow from '../components/ui/PlayerRow.jsx';
import ShareButton from '../components/ui/ShareButton.jsx';
import { SourceNote } from '../components/football/CoverageNote.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { getLeague, getLeagueClubs, getLeaguePlayers, hasClubProfile } from '../lib/football.js';
import { leagueEditorial } from '../content/articles.js';
import styles from '../styles/profile.module.css';

export default function LeaguePage() {
  const { id } = useParams();
  const league = getLeague(id);
  if (!league) return <NotFoundPage />;
  const editorial = leagueEditorial[league.id];
  const clubs = getLeagueClubs(league).filter(hasClubProfile);
  const players = getLeaguePlayers(league).slice(0, 18);
  const titleLeaders = clubs
    .map((club) => {
      const honour = club.honours?.find((item) => item.competition === league.name);
      return honour ? { club, honour } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.honour.count - a.honour.count);

  const leagueLd = {
    '@context': 'https://schema.org',
    '@type': 'SportsOrganization',
    name: league.name,
    url: `https://footycompass.com/leagues/${league.id}`,
    sport: 'Association football',
    foundingDate: league.foundedYear ? String(league.foundedYear) : undefined,
    areaServed: league.country,
    sameAs: [league.source?.wikidata].filter(Boolean),
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://footycompass.com/' },
      { '@type': 'ListItem', position: 2, name: 'Explore', item: 'https://footycompass.com/explore' },
      { '@type': 'ListItem', position: 3, name: 'Leagues', item: 'https://footycompass.com/explore/leagues' },
      { '@type': 'ListItem', position: 4, name: league.name, item: `https://footycompass.com/leagues/${league.id}` },
    ],
  };

  return (
    <>
      <Seo
        title={`${league.name} — clubs, players and history`}
        description={`Explore the ${league.name}: ${clubs.length} club profiles, ${league.playerIds?.length || 0} players in coverage, title history and league context.`}
        path={`/leagues/${league.id}`}
        type="profile"
        jsonLd={[leagueLd, breadcrumbLd]}
      />

      <header className={styles.profileHero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Explore', href: '/explore' }, { label: 'Leagues', href: '/explore/leagues' }, { label: league.name }]} />
          <div className={styles.profileHeroGrid}>
            <div className={styles.profileHeroCopy}>
              <div className={styles.profileEyebrowRow}>
                <span className="eyebrow">League profile</span>
                <Badge tone="outline">{league.country}</Badge>
              </div>
              <h1 className={styles.profileTitle}>{league.name}</h1>
              <div className={styles.profileMeta}>
                {league.foundedYear ? <span>Founded {league.foundedYear}</span> : null}
                <span className={styles.profileMetaDot} aria-hidden="true" />
                <span>{clubs.length} club profiles in coverage</span>
                <span className={styles.profileMetaDot} aria-hidden="true" />
                <span>{league.playerIds?.length || 0} players</span>
              </div>
              <p className={styles.profileLede}>{editorial?.dek || `${league.name} is a men’s top division in ${league.country}, represented here through the clubs and players in our dataset.`}</p>
              <div className={styles.profileActions}>
                <Link to="/explore/clubs" className={styles.primaryAction}>Browse clubs</Link>
                <Link to="/explore/players" className={styles.secondaryAction}>Browse players →</Link>
                <ShareButton title={`${league.name} on FootyCompass`} path={`/leagues/${league.id}`} />
              </div>
            </div>
            <div className={styles.profileHeroMark}>
              <LeagueMark league={league} size={168} />
              <div className={styles.profileFacts}>
                <div><span>Country</span><strong>{league.country}</strong></div>
                <div><span>Club profiles</span><strong>{clubs.length}</strong></div>
                <div><span>Players in coverage</span><strong>{league.playerIds?.length || 0}</strong></div>
                <div><span>Recorded title leaders</span><strong>{titleLeaders.length}</strong></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className={styles.profileSection}>
        <div className={`container ${styles.leagueIntroGrid}`}>
          <div className={styles.leagueIntroCopy}>
            <span className="eyebrow">The league</span>
            <h2>Context before the table.</h2>
            {editorial?.intro.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
          </div>
          <div className={styles.leagueWatch}>
            <span className="eyebrow">What to watch</span>
            <ul>
              {(editorial?.watchFor || []).map((item) => <li key={item}>{item}</li>)}
            </ul>
            {editorial?.source ? <a href={editorial.source} target="_blank" rel="noreferrer" className={styles.sourceInline}>League context source →</a> : null}
          </div>
        </div>
      </section>

      <section className={styles.profileSection}>
        <div className="container">
          <div className={styles.blockHead}>
            <div>
              <span className="eyebrow">Clubs in coverage</span>
              <h2>The names in the data.</h2>
            </div>
            <span className={styles.blockCount}>{clubs.length} profiles</span>
          </div>
          <div className={styles.leagueClubGrid}>
            {clubs.map((club) => <ClubCard key={club.id} club={club} />)}
          </div>
        </div>
      </section>

      <section className={styles.profileSection}>
        <div className={`container ${styles.profileColumns}`}>
          <div className={styles.profileMain}>
            <div className={styles.blockHead}>
              <div>
                <span className="eyebrow">Players</span>
                <h2>Careers that pass through the league.</h2>
              </div>
            </div>
            <div className={styles.playerListTwo}>
              {players.map((player) => <PlayerRow key={player.id} player={player} />)}
            </div>
            {league.playerIds?.length > players.length ? <p className={styles.blockNote}>Showing {players.length} of {league.playerIds.length}. Browse the full player directory for more.</p> : null}
          </div>
          <aside className={styles.profileSide}>
            <div className={styles.sideBlock}>
              <span className="eyebrow">Recorded title history</span>
              <h2 className={styles.sideTitle}>The winners in our source.</h2>
              {titleLeaders.length ? (
                <ul className={styles.titleList}>
                  {titleLeaders.slice(0, 10).map(({ club, honour }) => (
                    <li key={club.id}>
                      <span className={styles.titleClub}>{hasClubProfile(club) ? <Link to={`/clubs/${club.id}`}>{club.name}</Link> : club.name}</span>
                      <span className={styles.titleCount}>{honour.count}</span>
                      <span className={styles.titleSeasons}>{honour.seasons.slice(-4).map((season) => season.label).join(' · ')}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.blockNote}>No league winners are recorded in Wikidata for this competition in our coverage. We leave the gap visible.</p>
              )}
              <p className={styles.blockNote}>Counts are based on season winners recorded in Wikidata. They may lag the official record.</p>
            </div>
            <SourceNote entity={league} />
          </aside>
        </div>
      </section>

      <section className={styles.profileNext}>
        <div className={`container ${styles.profileNextGrid}`}>
          <div>
            <span className="eyebrow">Keep exploring</span>
            <h2>Follow the next thread.</h2>
          </div>
          <div className={styles.nextLinks}>
            <Link to="/explore/leagues">All leagues →</Link>
            <Link to="/explore/clubs">All clubs →</Link>
            <Link to="/connections">Connection explorer →</Link>
            <Link to="/play/daily">Daily Challenge →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
