import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { DATASET_META } from '../data/datasetMeta';
import { SITE_NAME } from '../utils/brand';
import PageFallback from './PageFallback';
import RandomFootballJourney from './RandomFootballJourney';

const HomePopularNow = lazy(() => import('./HomePopularNow'));
const HomeSpotlight = lazy(() => import('./HomeSpotlight'));

function openGlobalSearch() {
  if (typeof document === 'undefined') return;
  const btn = document.querySelector('.navbar__search-btn, .v2-btn--ghost');
  if (btn instanceof HTMLElement) btn.click();
}

export default function Home() {
  const playerCount = DATASET_META.playerCount.toLocaleString();

  return (
    <div className="v2-page">
      <div className="v2-container">
        <section className="v2-section" style={{ marginTop: '2rem' }}>
          <p className="v2-eyebrow">{SITE_NAME}</p>
          <h1 className="v2-h1">
            Explore football.<br />
            Test what you know.
          </h1>
          <p className="v2-p v2-p--lead">
            Search verified player, club, and league profiles, discover connections across the game,
            and play quizzes built from structured football data.
          </p>

          <div className="v2-flex v2-gap-md v2-mb-lg" style={{ flexWrap: 'wrap' }}>
            <button type="button" className="v2-btn v2-btn--primary v2-btn--lg" onClick={openGlobalSearch}>
              <span aria-hidden="true">⌕</span>
              Search players, clubs, leagues
            </button>
            <Link to="/browse" className="v2-btn v2-btn--lg">Explore players</Link>
            <Link to="/teams" className="v2-btn v2-btn--lg">Explore clubs</Link>
            <Link to="/quiz" className="v2-btn v2-btn--secondary v2-btn--lg">Take a quiz</Link>
          </div>

          <div className="v2-stat-grid" style={{ marginTop: '2rem' }}>
            <div className="v2-stat">
              <p className="v2-stat__value">{playerCount}</p>
              <p className="v2-stat__label">Players</p>
            </div>
            <div className="v2-stat">
              <p className="v2-stat__value">{DATASET_META.teamCount}</p>
              <p className="v2-stat__label">Clubs</p>
            </div>
            <div className="v2-stat">
              <p className="v2-stat__value">{DATASET_META.leagueCount}</p>
              <p className="v2-stat__label">Leagues</p>
            </div>
          </div>
        </section>

        <section className="v2-section">
          <div className="v2-grid v2-grid--4">
            <Link to="/quiz" className="v2-card">
              <h3 className="v2-card__title">Player quizzes</h3>
              <p className="v2-card__meta">Clues, career paths, and fair answer matching</p>
            </Link>
            <Link to="/club-quiz" className="v2-card">
              <h3 className="v2-card__title">Club quizzes</h3>
              <p className="v2-card__meta">Stadiums, rivalries, history, and identity</p>
            </Link>
            <Link to="/daily" className="v2-card">
              <h3 className="v2-card__title">Daily challenge</h3>
              <p className="v2-card__meta">Deterministic set of questions each day</p>
            </Link>
            <Link to="/leagues" className="v2-card">
              <h3 className="v2-card__title">Leagues</h3>
              <p className="v2-card__meta">Explore verified league profiles</p>
            </Link>
          </div>
        </section>

        <RandomFootballJourney variant="banner" />

        <section className="v2-section">
          <div className="v2-section__header">
            <h2 className="v2-section__title">Featured discovery</h2>
          </div>
          <Suspense fallback={<PageFallback label="Loading picks…" />}>
            <HomePopularNow />
          </Suspense>
        </section>

        <section className="v2-section">
          <Suspense fallback={<PageFallback label="Loading featured pick…" />}>
            <HomeSpotlight />
          </Suspense>
        </section>

        <footer className="v2-footer">
          <div className="v2-container">
            <div className="v2-footer__grid">
              <div>
                <p className="v2-eyebrow">FootyCompass</p>
                <p className="v2-p">Explore football. Test what you know.</p>
              </div>
              <div className="v2-footer__links">
                <Link to="/browse">Explore players</Link>
                <Link to="/teams">Explore clubs</Link>
                <Link to="/leagues">Leagues</Link>
                <Link to="/quiz">Player quiz</Link>
                <Link to="/club-quiz">Club quiz</Link>
                <Link to="/daily">Daily challenge</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/privacy">Privacy</Link>
                <Link to="/terms">Terms</Link>
                <Link to="/editorial">Data &amp; editorial</Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
