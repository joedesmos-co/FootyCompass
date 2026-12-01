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
      <div className={styles.utility}>
        <div className={`${styles.container} ${styles.utilityRow}`}>
          <span>Monday 30 November 2026</span>
          <span>Issue 01 · Football, edited</span>
          <Link to="/design-lab">Design lab index</Link>
        </div>
      </div>
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.masthead}`}>
          <Link to="/design-lab/heritage" className={styles.brand}>
            <CompassMark size={36} title={null} />
            <span>FootyCompass</span>
          </Link>
          <span className={styles.tagline}>Football, edited.</span>
          <form className={styles.search} onSubmit={search}>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the archive" aria-label="Search FootyCompass" />
            <button type="submit">Search</button>
          </form>
          <button type="button" className={styles.menuToggle} onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Toggle sections">Menu</button>
        </div>
        <form className={styles.mobileSearch} onSubmit={search}>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the archive" aria-label="Search FootyCompass" />
          <button type="submit">Search</button>
        </form>
        <div className={styles.navWrap}>
          <div className={`${styles.container} ${styles.navRow}`}>
            <nav className={styles.nav} aria-label="Football sections">
              {NAV.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
            </nav>
            <div className={styles.labBar}>
              <span>Reference</span>
              <Link to="/design-lab/heritage" className={active === 'home' ? styles.active : ''}>Home</Link>
              <Link to="/design-lab/heritage/player" className={active === 'player' ? styles.active : ''}>Player</Link>
              <Link to="/design-lab/heritage/club" className={active === 'club' ? styles.active : ''}>Club</Link>
            </div>
          </div>
          {menuOpen ? <nav className={styles.mobileNav} aria-label="Mobile football sections">{NAV.map((item) => <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}</nav> : null}
        </div>
      </header>
      <main>{children}</main>
      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerGrid}`}>
          <div>
            <Link to="/design-lab/heritage" className={styles.footerBrand}><CompassMark size={30} title={null} /><span>FootyCompass</span></Link>
            <p>An independent football archive: careers, clubs, competitions, games and original guides. This is a visual direction, not a live service.</p>
          </div>
          <div className={styles.footerCols}>
            <div><span>Archive</span><Link to="/explore/players">Players</Link><Link to="/explore/clubs">Clubs</Link><Link to="/explore/leagues">Leagues</Link></div>
            <div><span>Play</span><Link to="/play">Games</Link><Link to="/tools">Tools</Link><Link to="/learn">Guides</Link></div>
            <div><span>Trust</span><Link to="/sources">Data sources</Link><Link to="/editorial">Editorial standards</Link><Link to="/contact">Corrections</Link></div>
          </div>
        </div>
        <div className={`${styles.container} ${styles.footerBottom}`}>
          <span>Design direction B · Heritage</span>
          <span>Messi photo: Hossein Zohrevand, CC BY 4.0 · Camp Nou photos: Oh-Barcelona.com CC BY 2.0 / Paolo Costa Baldi CC BY-SA 3.0 · <Link to="/design-lab/credits">Credits</Link></span>
        </div>
      </footer>
    </div>
  );
}
