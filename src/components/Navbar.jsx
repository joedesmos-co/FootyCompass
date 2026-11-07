import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const UniversalSearch = lazy(() => import('./UniversalSearch'));

function isQuizSectionActive(pathname) {
  return (
    pathname === '/quiz' ||
    pathname.startsWith('/club-quiz') ||
    pathname === '/daily'
  );
}

function isExploreSectionActive(pathname) {
  return (
    pathname === '/browse' ||
    pathname === '/teams' ||
    pathname === '/leagues' ||
    pathname.startsWith('/player/') ||
    pathname.startsWith('/team/') ||
    pathname.startsWith('/league/') ||
    pathname.startsWith('/national-team')
  );
}

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const searchButtonRef = useRef(null);
  const { pathname } = useLocation();
  const quizNavActive = isQuizSectionActive(pathname);
  const exploreNavActive = isExploreSectionActive(pathname);

  const handleSearchClose = useCallback(() => {
    setSearchOpen(false);
    searchButtonRef.current?.focus();
  }, []);

  return (
    <header className="v2-nav">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="v2-flex v2-items-center v2-gap-md">
        <NavLink to="/" className="v2-nav__brand">
          FootyCompass
        </NavLink>
        <button
          ref={searchButtonRef}
          type="button"
          className="v2-btn v2-btn--ghost v2-btn--sm"
          aria-label="Search players, clubs, and leagues"
          aria-expanded={searchOpen}
          aria-haspopup="dialog"
          onClick={() => setSearchOpen(true)}
        >
          <span aria-hidden="true">⌕</span>
          <span>Search</span>
        </button>
      </div>
      <nav className="v2-nav__links" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => `v2-nav__link${isActive ? ' v2-nav__link--active' : ''}`}>
          Home
        </NavLink>
        <NavLink to="/browse" className={() => `v2-nav__link${exploreNavActive ? ' v2-nav__link--active' : ''}`}>
          Explore
        </NavLink>
        <NavLink to="/quiz" className={() => `v2-nav__link${quizNavActive ? ' v2-nav__link--active' : ''}`}>
          Quizzes
        </NavLink>
        <NavLink to="/daily" className={({ isActive }) => `v2-nav__link${isActive ? ' v2-nav__link--active' : ''}`}>
          Daily
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => `v2-nav__link${isActive ? ' v2-nav__link--active' : ''}`}>
          About
        </NavLink>
      </nav>
      {searchOpen && (
        <Suspense
          fallback={
            <p className="page-loading page-loading--overlay" role="status" aria-live="polite">
              Opening search…
            </p>
          }
        >
          <UniversalSearch open onClose={handleSearchClose} />
        </Suspense>
      )}
    </header>
  );
}
