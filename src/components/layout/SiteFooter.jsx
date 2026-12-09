import { Link } from 'react-router-dom';
import Wordmark from '../brand/Wordmark.jsx';
import CompassMark from '../brand/CompassMark.jsx';
import layoutMeta from '../../data/layoutMeta.json';
import styles from '../../styles/layout.module.css';

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'My Club', to: '/my-club' },
      { label: 'Players', to: '/explore/players' },
      { label: 'Clubs', to: '/explore/clubs' },
      { label: 'Leagues', to: '/explore/leagues' },
      { label: 'Universal search', to: '/search' },
      { label: 'Flair beta', to: '/design-lab/flair' },
    ],
  },
  {
    title: 'Games',
    links: [
      { label: 'Games hub', to: '/play' },
      { label: 'Daily Challenge', to: '/play/daily' },
      { label: 'Career Guess', to: '/play/career-guess' },
      { label: 'Mystery Player', to: '/play/mystery-player' },
      { label: 'Club Mastery', to: '/play/club-mastery' },
    ],
  },
  {
    title: 'Tools',
    links: [
      { label: 'Starting XI Builder', to: '/tools/xi-builder' },
      { label: 'Dream Team Builder', to: '/tools/dream-team' },
      { label: 'Formation guide', to: '/learn/beginners/formations' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'Club guides', to: '/learn/club-guides' },
      { label: 'History & legends', to: '/learn/history' },
      { label: 'Beginner guides', to: '/learn/beginners' },
      { label: 'Editorial standards', to: '/editorial' },
    ],
  },
];

export default function SiteFooter() {
  const stats = layoutMeta.stats;
  const META = layoutMeta.meta;
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <Wordmark size={34} footer />
            <p className={styles.footerTagline}>
              Discover the players, understand the clubs, challenge your knowledge and explore the game through sourced records and original guides.
            </p>
            <div className={styles.footerFreshness}>
              <CompassMark size={18} title={null} />
              <span>
                Data retrieved {META.retrievedAt} · {stats.players} players · {stats.spells} documented spells
              </span>
            </div>
          </div>
          <div className={styles.footerCols}>
            {columns.map((column) => (
              <div key={column.title} className={styles.footerCol}>
                <h2 className={styles.footerColTitle}>{column.title}</h2>
                <ul className={styles.footerLinks}>
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2026 FootyCompass. An independent football discovery project.</p>
          <nav className={styles.footerLegal} aria-label="Legal and trust">
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/sources">Data sources</Link>
          </nav>
          <p className={styles.footerNote}>Google AdSense supports substantial pages. No fabricated statistics. Corrections welcome.</p>
        </div>
      </div>
    </footer>
  );
}
