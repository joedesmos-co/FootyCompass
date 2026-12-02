import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import SearchBar from '../components/ui/SearchBar.jsx';
import { getDatasetStats } from '../lib/football.js';
import styles from '../styles/explore.module.css';

const SECTIONS = [
  { to: '/explore/players', title: 'Players', copy: 'Careers, positions, clubs and the records attached to them.', meta: '142 players' },
  { to: '/explore/clubs', title: 'Clubs', copy: 'Identity, grounds, honours and the players in coverage.', meta: '41 club profiles' },
  { to: '/explore/leagues', title: 'Leagues', copy: 'Competitions, club coverage and recorded title history.', meta: '9 leagues' },
];

const DESTINATIONS = [
  { to: '/play/daily', title: 'Daily Challenge', copy: 'Five sourced questions, one shared UTC date.', meta: 'Play' },
  { to: '/tools/xi-builder', title: 'Starting XI', copy: 'A real tactics board with local saves and PNG export.', meta: 'Build' },
  { to: '/learn', title: 'Learn', copy: 'Club guides, football history and beginner explainers.', meta: 'Read' },
  { to: '/search', title: 'Universal search', copy: 'Find a player, club, league, guide or tool immediately.', meta: 'Search' },
];

export default function ExplorePage() {
  const stats = getDatasetStats();
  return (
    <>
      <Seo
        title="Explore — players, clubs and leagues"
        description="Browse sourced football players, clubs and leagues. Direct routes to careers, honours, grounds and the shared data coverage."
        path="/explore"
      />

      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Explore' }]} />
          <span className="eyebrow">The archive</span>
          <h1 className={styles.heroTitle}>Every way into the game.</h1>
          <p className={styles.heroLede}>Start with a player, a club or a competition. Every route leads to the same sourced records, with coverage and sources visible along the way.</p>
          <SearchBar large />
        </div>
      </section>

      <section className={styles.directorySection}>
        <div className="container">
          <div className={styles.directoryGrid}>
            {SECTIONS.map((item, index) => (
              <Link key={item.to} to={item.to} className={styles.directoryCard}>
                <span className={styles.directoryNumber}>{String(index + 1).padStart(2, '0')} / {item.meta}</span>
                <h2>{item.title}</h2>
                <p>{item.copy}</p>
                <span className={styles.directoryCta}>Browse {item.title.toLowerCase()} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.collectionSection}>
        <div className="container">
          <div className={styles.tableHeading}>
            <div><span className="eyebrow">Games, tools and reading</span><h2>Use the archive.</h2></div>
            <p>The dataset is the foundation. These surfaces turn it into questions, tactics and stories.</p>
          </div>
          <div className={styles.collectionGrid}>
            {DESTINATIONS.map((item) => (
              <Link key={item.to} to={item.to} className={styles.collectionCard}>
                <span className={styles.collectionEyebrow}>{item.meta}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <span>Open →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <div className={styles.coverageFooter}>
          <span>{stats.players} players · {stats.clubs} club profiles · {stats.leagues} leagues · snapshot {stats.sourcedAt}</span>
          <Link to="/sources">Data sources and coverage →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
