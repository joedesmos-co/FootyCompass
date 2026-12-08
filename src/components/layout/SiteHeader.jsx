import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Wordmark from '../brand/Wordmark.jsx';
import { lazy, Suspense } from 'react';
import ClubMark from '../ui/ClubMark.jsx';
import { getMyClubId } from '../../lib/myClub.js';
import styles from '../../styles/layout.module.css';

const SearchDialog = lazy(() => import('../ui/SearchDialog.jsx'));

const navItems = [
  { label: 'Players', to: '/explore/players', prefixes: ['/explore/players', '/players/'] },
  { label: 'Clubs', to: '/explore/clubs', prefixes: ['/explore/clubs', '/clubs/'] },
  { label: 'Leagues', to: '/explore/leagues', prefixes: ['/explore/leagues', '/leagues/'] },
  { label: 'Games', to: '/play', prefixes: ['/play'] },
  { label: 'Tools', to: '/tools', prefixes: ['/tools'] },
  { label: 'Learn', to: '/learn', prefixes: ['/learn'] },
  { label: 'Flair', to: '/design-lab/flair', prefixes: ['/design-lab/flair'], accent: true },
];

export default function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [myClubId, setMyClubId] = useState(() => getMyClubId());
  const [myClub, setMyClub] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setMyClubId(getMyClubId());
  }, [location.pathname]);

  useEffect(() => {
    if (!myClubId) { setMyClub(null); return undefined; }
    let alive = true;
    import('../../lib/layoutIndex.js').then(({ getLayoutClub }) => { if (alive) setMyClub(getLayoutClub(myClubId)); });
    return () => { alive = false; };
  }, [myClubId]);

  useEffect(() => {
    function onKeyDown(event) {
      const target = event.target;
      const typing = target instanceof HTMLElement && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      } else if (event.key === '/' && !typing) {
        event.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (menuOpen) document.body.classList.add('no-scroll');
    else document.body.classList.remove('no-scroll');
    return () => document.body.classList.remove('no-scroll');
  }, [menuOpen]);

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
  const path = location.pathname;
  const isActive = (item) => item.prefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`) || (prefix.endsWith('/') && path.startsWith(prefix)));

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Wordmark size={28} onClick={() => setMenuOpen(false)} />
          <nav className={styles.nav} aria-label="Primary">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={`${styles.navLink} ${item.accent ? styles.navLinkFlair : ''} ${isActive(item) ? styles.navLinkActive : ''}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className={styles.headerActions}>
            <button type="button" className={styles.searchButton} onClick={() => setSearchOpen(true)} aria-label="Search FootyCompass">
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="m13 13 4 4" strokeLinecap="square" />
              </svg>
              <span className={styles.searchLabel}>Search</span>
            </button>
            <kbd className={styles.kbd} aria-hidden="true">{isMac ? '⌘' : 'Ctrl'} K</kbd>
            {myClub ? <Link to="/my-club" className={styles.myClubLink}><ClubMark club={myClub} size={22} /><span>{myClub.shortName || myClub.name}</span></Link> : <Link to="/my-club" className={styles.myClubLink} aria-label="Choose My Club"><span aria-hidden="true" className={styles.myClubGlyph}>＋</span><span>My Club</span></Link>}
            <Link to="/play/daily" className={styles.dailyLink}>
              <span className={styles.dailyDot} aria-hidden="true" />
              Daily
            </Link>
            <button
              type="button"
              className={`${styles.menuButton} ${menuOpen ? styles.menuButtonOpen : ''}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div id="mobile-menu" className={styles.mobileMenu}>
          <nav className={styles.mobileNav} aria-label="Mobile primary">
            {navItems.map((item, index) => (
              <NavLink key={item.to} to={item.to} className={`${styles.mobileNavLink} ${item.accent ? styles.mobileNavFlair : ''} ${isActive(item) ? styles.mobileNavActive : ''}`} onClick={() => setMenuOpen(false)}>
                <span>{item.label}</span>
                <span className={styles.mobileNavNumber}>{String(index + 1).padStart(2, '0')}</span>
              </NavLink>
            ))}
          </nav>
          <div className={styles.mobileMenuActions}>
            <button type="button" className={styles.mobileSearch} onClick={() => { setMenuOpen(false); setSearchOpen(true); }}>
              <span>Search the football world</span>
              <span aria-hidden="true">↗</span>
            </button>
            <Link to="/my-club" className={styles.mobileDaily} onClick={() => setMenuOpen(false)}>
              {myClub ? <ClubMark club={myClub} size={24} /> : <span aria-hidden="true">＋</span>}
              <span>{myClub ? `My club · ${myClub.shortName || myClub.name}` : 'Choose My Club'}</span>
            </Link>
            <Link to="/play/daily" className={styles.mobileDaily} onClick={() => setMenuOpen(false)}>
              <span className={styles.dailyDot} aria-hidden="true" />
              Today’s daily challenge
            </Link>
          </div>
          <div className={styles.mobileMenuFoot}>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link to="/sources" onClick={() => setMenuOpen(false)}>Data sources</Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
        </div>
      ) : null}

      {searchOpen ? <Suspense fallback={null}><SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} /></Suspense> : null}
    </>
  );
}
