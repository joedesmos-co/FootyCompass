import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useDesignLabReady from '../useDesignLabReady.js';
import CultureMark from './CultureMark.jsx';
import styles from './styles.module.css';
import './fonts.css';

const NAV = [
  { label: 'Players', to: '/explore/players' },
  { label: 'Clubs', to: '/explore/clubs' },
  { label: 'Leagues', to: '/explore/leagues' },
  { label: 'Games', to: '/play' },
  { label: 'Tools', to: '/tools' },
  { label: 'Learn', to: '/learn' },
];

const LAB = [
  { key: 'home', label: 'Front page', to: '/design-lab/culture' },
  { key: 'player', label: 'Player file', to: '/design-lab/culture/player' },
  { key: 'club', label: 'Club file', to: '/design-lab/culture/club' },
  { key: 'game', label: 'Daily game', to: '/design-lab/culture/game' },
  { key: 'xi', label: 'XI builder', to: '/design-lab/culture/xi' },
];

function dateLabel() {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}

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
      <a href="#main" className={styles.skipLink}>Skip to content</a>

      <div className={styles.utility}>
        <div className={`${styles.container} ${styles.utilityRow}`}>
          <span>{dateLabel()}</span>
          <span>Issue 01 · Football culture, kept in print</span>
          <Link to="/design-lab">Design lab index</Link>
        </div>
      </div>

      <header className={styles.header}>
        <div className={`${styles.container} ${styles.masthead}`}>
          <Link to="/design-lab/culture" className={styles.brand}>
            <CultureMark size={42} title={null} />
            <span className={styles.brandText}>
              <strong>FootyCompass</strong>
              <small>The football culture archive</small>
            </span>
          </Link>

          <form className={styles.search} onSubmit={search} role="search">
            <label htmlFor="culture-search" className={styles.srOnly}>Search FootyCompass</label>
            <input
              id="culture-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a player, club or competition"
            />
            <button type="submit">Search</button>
          </form>

          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="culture-mobile-menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        <form className={styles.mobileSearch} onSubmit={search} role="search">
          <label htmlFor="culture-search-mobile" className={styles.srOnly}>Search FootyCompass</label>
          <input
            id="culture-search-mobile"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the football archive"
          />
          <button type="submit">Search</button>
        </form>

        <div className={styles.navWrap}>
          <div className={`${styles.container} ${styles.navRow}`}>
            <nav className={styles.nav} aria-label="Football sections">
              {NAV.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
            </nav>
            <nav className={styles.labBar} aria-label="Football Culture reference pages">
              <span>Reference</span>
              {LAB.map((item) => (
                <Link key={item.key} to={item.to} className={active === item.key ? styles.labActive : ''} aria-current={active === item.key ? 'page' : undefined}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          {menuOpen ? (
            <div id="culture-mobile-menu" className={styles.mobileMenu}>
              <div className={styles.container}>
                <nav className={styles.mobileNav} aria-label="Mobile football sections">
                  {NAV.map((item) => <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
                </nav>
                <div className={styles.mobileLab}>
                  <span>Football Culture reference</span>
                  {LAB.map((item) => (
                    <Link key={item.key} to={item.to} onClick={() => setMenuOpen(false)} className={active === item.key ? styles.labActive : ''}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerGrid}`}>
          <div className={styles.footerBrandCol}>
            <Link to="/design-lab/culture" className={styles.footerBrand}>
              <CultureMark size={36} title={null} />
              <span>FootyCompass</span>
            </Link>
            <p>An independent football archive of careers, clubs, competitions, games and original guides. This is a design reference, not a live service.</p>
            <span className={styles.footerIssue}>Football Culture · Concept 04</span>
          </div>
          <div className={styles.footerCol}>
            <span>Read</span>
            <Link to="/explore/players">Players</Link>
            <Link to="/explore/clubs">Clubs</Link>
            <Link to="/explore/leagues">Leagues</Link>
          </div>
          <div className={styles.footerCol}>
            <span>Play</span>
            <Link to="/play">Games</Link>
            <Link to="/design-lab/culture/game">Daily game</Link>
            <Link to="/design-lab/culture/xi">XI builder</Link>
          </div>
          <div className={styles.footerCol}>
            <span>Trust</span>
            <Link to="/sources">Data sources</Link>
            <Link to="/editorial">Editorial standards</Link>
            <Link to="/design-lab/credits">Credits & licences</Link>
          </div>
        </div>
        <div className={`${styles.container} ${styles.footerBottom}`}>
          <span>Design reference · noindex · no production deployment</span>
          <span>
            Messi photo: Hossein Zohrevand, CC BY 4.0 · Stadium: Oh-Barcelona.com, CC BY 2.0 · Programme and terrace archive: public domain / CC · <Link to="/design-lab/credits">All credits</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
