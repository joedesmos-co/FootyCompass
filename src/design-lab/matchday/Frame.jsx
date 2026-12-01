import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CompassMark from '../../components/brand/CompassMark.jsx';
import useDesignLabReady from '../useDesignLabReady.js';
import styles from './styles.module.css';
import '../fonts.css';

const NAV = [
  { label: 'Players', to: '/explore/players' },
  { label: 'Clubs', to: '/explore/clubs' },
  { label: 'Leagues', to: '/explore/leagues' },
  { label: 'Games', to: '/play' },
  { label: 'Tools', to: '/tools' },
  { label: 'Learn', to: '/learn' },
];

export default function Frame({ children, active = 'home' }) {
  useDesignLabReady();
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function search(event) {
    event.preventDefault();
    navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search');
  }

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <div className={`${styles.container} ${styles.topbarRow}`}>
          <span>Monday 30 November 2026</span>
          <span>FootyCompass data snapshot · 29 November 2026</span>
          <Link to="/design-lab">Design lab index</Link>
        </div>
      </div>

      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerRow}`}>
          <Link to="/design-lab/matchday" className={styles.brand}>
            <CompassMark size={30} title={null} />
            <span>Footy<em>Compass</em></span>
          </Link>
          <nav className={styles.nav} aria-label="Football sections">
            {NAV.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          </nav>
          <div className={styles.headerActions}>
            <form className={styles.search} onSubmit={search}>
              <span aria-hidden="true">⌕</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search players, clubs, leagues" aria-label="Search FootyCompass" />
              <button type="submit">Search</button>
            </form>
            <button type="button" className={styles.menuToggle} onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Toggle sections">
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
        <form className={styles.mobileSearch} onSubmit={search}>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search players, clubs, leagues" aria-label="Search FootyCompass" />
          <button type="submit">Search</button>
        </form>
        {menuOpen ? (
          <nav className={styles.mobileNav} aria-label="Mobile football sections">
            {NAV.map((item) => <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
          </nav>
        ) : null}
        <div className={styles.labBar}>
          <div className={`${styles.container} ${styles.labBarRow}`}>
            <span>Reference page</span>
            <Link to="/design-lab/matchday" className={active === 'home' ? styles.labActive : ''}>Home</Link>
            <Link to="/design-lab/matchday/player" className={active === 'player' ? styles.labActive : ''}>Player</Link>
            <Link to="/design-lab/matchday/club" className={active === 'club' ? styles.labActive : ''}>Club</Link>
            <span className={styles.labNote}>Design validation · not production</span>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerTop}`}>
          <div>
            <Link to="/design-lab/matchday" className={styles.footerBrand}>
              <CompassMark size={28} title={null} />
              <span>FootyCompass</span>
            </Link>
            <p>A football information product built on sourced careers, clubs and competitions. This page is a visual reference, not a live match service.</p>
          </div>
          <div className={styles.footerCols}>
            <div>
              <span>Explore</span>
              <Link to="/explore/players">Players</Link>
              <Link to="/explore/clubs">Clubs</Link>
              <Link to="/explore/leagues">Leagues</Link>
            </div>
            <div>
              <span>Play & learn</span>
              <Link to="/play">Games</Link>
              <Link to="/tools">Tools</Link>
              <Link to="/learn">Guides</Link>
            </div>
            <div>
              <span>Trust</span>
              <Link to="/sources">Data sources</Link>
              <Link to="/editorial">Editorial standards</Link>
              <Link to="/contact">Corrections</Link>
            </div>
          </div>
        </div>
        <div className={`${styles.container} ${styles.footerBottom}`}>
          <span>Design direction A · Matchday</span>
          <span>Messi photo: Hossein Zohrevand, CC BY 4.0 · Stadium: Oh-Barcelona.com, CC BY 2.0 / Paolo Costa Baldi, CC BY-SA 3.0 · <Link to="/design-lab/credits">Credits</Link></span>
        </div>
      </footer>
    </div>
  );
}
