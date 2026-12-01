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
      <div className={styles.topline}>
        <div className={`${styles.container} ${styles.toplineRow}`}>
          <span>30 · 11 · 26</span>
          <span>FootyCompass / football in full</span>
          <Link to="/design-lab">Design lab index</Link>
        </div>
      </div>
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerRow}`}>
          <Link to="/design-lab/night" className={styles.brand}>
            <CompassMark size={30} title={null} />
            <span>Footy<em>Compass</em></span>
          </Link>
          <nav className={styles.nav} aria-label="Football sections">
            {NAV.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          </nav>
          <form className={styles.search} onSubmit={search}>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the game" aria-label="Search FootyCompass" />
            <button type="submit" aria-label="Search">↗</button>
          </form>
          <button type="button" className={styles.menuToggle} onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Toggle sections">
            <span />
            <span />
          </button>
        </div>
        <form className={styles.mobileSearch} onSubmit={search}>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the game" aria-label="Search FootyCompass" />
          <button type="submit">Search</button>
        </form>
        {menuOpen ? <nav className={styles.mobileNav} aria-label="Mobile football sections">{NAV.map((item) => <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}</nav> : null}
        <div className={styles.labBar}>
          <div className={`${styles.container} ${styles.labRow}`}>
            <span>Reference</span>
            <Link to="/design-lab/night" className={active === 'home' ? styles.labActive : ''}>Home</Link>
            <Link to="/design-lab/night/player" className={active === 'player' ? styles.labActive : ''}>Player</Link>
            <Link to="/design-lab/night/club" className={active === 'club' ? styles.labActive : ''}>Club</Link>
            <span className={styles.labNote}>Design validation · not production</span>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerGrid}`}>
          <div>
            <Link to="/design-lab/night" className={styles.footerBrand}><CompassMark size={30} title={null} /><span>FootyCompass</span></Link>
            <p>An independent football product: sourced careers, club records, competitions, games and original guides.</p>
          </div>
          <div className={styles.footerCols}>
            <div><span>Explore</span><Link to="/explore/players">Players</Link><Link to="/explore/clubs">Clubs</Link><Link to="/explore/leagues">Leagues</Link></div>
            <div><span>Product</span><Link to="/play">Games</Link><Link to="/tools">Tools</Link><Link to="/learn">Learn</Link></div>
            <div><span>Data</span><Link to="/sources">Sources</Link><Link to="/editorial">Standards</Link><Link to="/contact">Corrections</Link></div>
          </div>
        </div>
        <div className={`${styles.container} ${styles.footerBottom}`}>
          <span>Design direction C · Night Match</span>
          <span>Messi photo: Hossein Zohrevand, CC BY 4.0 · Camp Nou photos: Oh-Barcelona.com CC BY 2.0 / Paolo Costa Baldi CC BY-SA 3.0 · <Link to="/design-lab/credits">Credits</Link></span>
        </div>
      </footer>
    </div>
  );
}
