import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import SearchBar from '../components/ui/SearchBar.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Stat from '../components/ui/Stat.jsx';
import Badge from '../components/ui/Badge.jsx';
import { ButtonLink } from '../components/ui/Button.jsx';
import PlayerMark from '../components/ui/PlayerMark.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import LeagueCard from '../components/football/LeagueCard.jsx';
import ClubCard from '../components/football/ClubCard.jsx';
import { getDatasetStats, getFeaturedClubs, getPlayer, getTeammateOverlaps, leagues, players } from '../lib/football.js';
import styles from '../styles/explore.module.css';

function ConnectionHighlight({ playerId, index }) {
  const player = getPlayer(playerId);
  if (!player) return null;
  const overlaps = getTeammateOverlaps(playerId);
  const best = overlaps[0];
  if (!best) return null;
  return (
    <Link to={`/connections?player=${player.id}`} className={styles.connectionCard}>
      <div className={styles.connectionCardTop}>
        <span>0{index + 1} / documented connection</span>
        <Badge tone="outline">{best.years}</Badge>
      </div>
      <div className={styles.connectionMarks}>
        <PlayerMark player={player} club={best.club} size="md" />
        <span className={styles.connectionLine} aria-hidden="true" />
        <ClubMark club={best.club || { name: best.clubName }} size={56} />
        <span className={styles.connectionLine} aria-hidden="true" />
        <PlayerMark player={best.player} club={best.club} size="md" />
      </div>
      <h3>{player.name} <span>&</span> {best.player.name}</h3>
      <p>Documented overlap at {best.clubName}, {best.years}.</p>
      <span className={styles.connectionCardCta}>Explore the connection →</span>
    </Link>
  );
}

export default function ExplorePage() {
  const stats = getDatasetStats();
  const featuredClubs = getFeaturedClubs(8);
  const womenCount = players.filter((p) => p.gender === 'women').length;
  const oneClubCount = players.filter((p) => p.spells.length === 1).length;
  const mostTravelled = [...players].sort((a, b) => b.spells.length - a.spells.length).slice(0, 3);
  const highlightIds = ['lionel-messi', 'cristiano-ronaldo', 'erling-haaland'];

  return (
    <>
      <Seo
        title="Explore football players, clubs, leagues and connections"
        description="Search a sourced football database: player careers, club histories, league coverage and documented teammate overlaps. No fabricated statistics."
        path="/explore"
      />

      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <span className="eyebrow">Explore / the database</span>
            <h1 className={styles.heroTitle}>The football world, connected.</h1>
            <p className={styles.heroLede}>
              Search players, clubs and leagues, then follow the career spells that link them. Every profile shows its source, its gaps and the date the data was retrieved.
            </p>
            <SearchBar large />
          </div>
          <div className={styles.heroStats}>
            <Stat value={stats.players} label="Players" />
            <Stat value={stats.clubs} label="Club profiles" />
            <Stat value={stats.leagues} label="Leagues" />
            <Stat value={stats.spells} label="Documented spells" />
          </div>
        </div>
      </section>

      <section className={`section ${styles.directorySection}`}>
        <div className="container">
          <div className={styles.directoryGrid}>
            <Link to="/explore/players" className={styles.directoryCard}>
              <span className={styles.directoryNumber}>01</span>
              <h2>Players</h2>
              <p>Careers, positions, nationality, honours and documented overlaps across {stats.players} footballers.</p>
              <span className={styles.directoryCta}>Browse players →</span>
            </Link>
            <Link to="/explore/clubs" className={styles.directoryCard}>
              <span className={styles.directoryNumber}>02</span>
              <h2>Clubs</h2>
              <p>Identity, leagues, honours and the players in our coverage. Not a live squad list — a sourced snapshot.</p>
              <span className={styles.directoryCta}>Browse clubs →</span>
            </Link>
            <Link to="/explore/leagues" className={styles.directoryCard}>
              <span className={styles.directoryNumber}>03</span>
              <h2>Leagues</h2>
              <p>Competition context, club coverage and title records from nine men’s top divisions.</p>
              <span className={styles.directoryCta}>Browse leagues →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className={`section ${styles.collectionSection}`}>
        <div className="container">
          <SectionHeading
            eyebrow="Discovery paths"
            title="Follow an interest, not an algorithm."
            description="These paths are built from the dataset. They are shortcuts into the archive, not claims about the only way to be a football fan."
          />
          <div className={styles.collectionGrid}>
            <Link to="/explore/players?gender=women" className={styles.collectionCard}>
              <span className={styles.collectionEyebrow}>The women’s game</span>
              <strong>{womenCount}</strong>
              <h3>Players across the women’s game</h3>
              <p>Marta, Aitana Bonmatí, Ada Hegerberg, Alexia Putellas and more, with their club careers and documented overlaps.</p>
              <span>Explore →</span>
            </Link>
            <Link to="/explore/players?collection=one-club" className={styles.collectionCard}>
              <span className={styles.collectionEyebrow}>One-club careers</span>
              <strong>{oneClubCount}</strong>
              <h3>Players with a single recorded club</h3>
              <p>Not a moral ranking. Just careers where our source records one senior club spell.</p>
              <span>Explore →</span>
            </Link>
            <Link to="/explore/players?sort=spells" className={styles.collectionCard}>
              <span className={styles.collectionEyebrow}>Most travelled</span>
              <strong>{mostTravelled[0]?.spells.length || 0}</strong>
              <h3>The longest career paths</h3>
              <p>{mostTravelled.map((p) => p.name).join(', ')} have the most documented club spells in the current data.</p>
              <span>Explore →</span>
            </Link>
            <Link to="/connections" className={styles.collectionCard}>
              <span className={styles.collectionEyebrow}>Connections</span>
              <strong>↗</strong>
              <h3>Follow a dressing room</h3>
              <p>See which careers overlap at the same club, and which players shared a badge in different eras.</p>
              <span>Explore →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Featured connections"
            title="Real overlaps, shown with their working."
            description="A connection is only labelled as a documented overlap when the dated spells intersect. Shared clubs without overlap are labelled separately."
          />
          <div className={styles.connectionGrid}>
            {highlightIds.map((id, index) => (
              <ConnectionHighlight key={id} playerId={id} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.leagueSection}`}>
        <div className="container">
          <SectionHeading
            eyebrow="Competitions"
            title="Pick a league. Meet its clubs."
            description="League pages collect the clubs, players and recorded title history in our coverage."
            action="All leagues"
            actionHref="/explore/leagues"
          />
          <div className={styles.leagueGrid}>
            {leagues.map((league) => (
              <LeagueCard key={league.id} league={league} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Clubs"
            title="A club is more than a badge."
            description="Identity, ground, honours, legends and rivalries — with a visible line between what we know and what we do not."
            action="All clubs"
            actionHref="/explore/clubs"
          />
          <div className={styles.clubGrid}>
            {featuredClubs.map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
          <div className={styles.exploreCta}>
            <ButtonLink to="/search" variant="ghost">Search the whole archive</ButtonLink>
            <ButtonLink to="/play/daily" variant="primary">Play the daily challenge</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
