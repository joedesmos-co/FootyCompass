import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { DATASET_META } from '../data/datasetMeta';
import { SITE_NAME } from '../utils/brand';
import PageFallback from './PageFallback';
import HomeQuickNav from './HomeQuickNav';
import HomeTrustStrip from './HomeTrustStrip';
import RandomFootballJourney from './RandomFootballJourney';

const HomePopularNow = lazy(() => import('./HomePopularNow'));
const HomeSpotlight = lazy(() => import('./HomeSpotlight'));

function openGlobalSearch() {
  if (typeof document === 'undefined') return;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  const btn = document.querySelector('.navbar__search-btn');
  if (btn instanceof HTMLElement) btn.click();
}

export default function Home() {
  const playerCount = DATASET_META.playerCount.toLocaleString();

  return (
    <div className="home home--premium home--sports home--v2">
      <section className="hero hero--home hero--redesign hero--polished hero--sports">
        <div className="hero__content">
          <p className="hero__eyebrow">{SITE_NAME}</p>
          <h1 className="hero__title hero__title--seo">
            Explore football.
            <br />
            Test what you know.
          </h1>
          <p className="hero__subcopy hero__subcopy--lead">
            Search verified player, club, and league profiles, discover connections across the game,
            and play quizzes built from structured football data.
          </p>

          <div className="hero__search" role="search">
            <button type="button" className="hero__search-btn" onClick={openGlobalSearch}>
              <span className="hero__search-icon" aria-hidden="true">
                ⌕
              </span>
              <span className="hero__search-label">Search players, clubs, and leagues</span>
            </button>
          </div>

          <div className="hero__actions hero__actions--inline">
            <Link to="/browse" className="btn btn--primary btn--large">
              Explore players
            </Link>
            <Link to="/teams" className="btn btn--secondary btn--large">
              Explore clubs
            </Link>
            <Link to="/quiz" className="btn btn--ghost btn--large">
              Take a quiz
            </Link>
          </div>
          <RandomFootballJourney variant="inline" className="hero__journey-cta" />

          <dl className="hero__stats hero__scoreboard" aria-label="Coverage at a glance">
            <div>
              <dt>{playerCount}</dt>
              <dd>Players</dd>
            </div>
            <div>
              <dt>{DATASET_META.teamCount}</dt>
              <dd>Clubs</dd>
            </div>
            <div>
              <dt>{DATASET_META.leagueCount}</dt>
              <dd>Leagues</dd>
            </div>
          </dl>
        </div>

        <aside className="hero-preview" aria-label="Start here">
          <p className="hero-preview__label">Start here</p>
          <Link to="/quiz" className="hero-preview__item">
            <span className="hero-preview__mode">Player quizzes</span>
            <span className="hero-preview__desc">Clues, career paths, and fair answer matching</span>
          </Link>
          <Link to="/club-quiz" className="hero-preview__item">
            <span className="hero-preview__mode">Club quizzes</span>
            <span className="hero-preview__desc">Stadiums, rivalries, history, and identity</span>
          </Link>
          <Link to="/daily" className="hero-preview__item">
            <span className="hero-preview__mode">Daily challenge</span>
            <span className="hero-preview__desc">A deterministic set of questions each day</span>
          </Link>
        </aside>
      </section>

      <HomeQuickNav />

      <RandomFootballJourney variant="banner" />

      <Suspense fallback={<PageFallback label="Loading picks…" />}>
        <HomePopularNow />
      </Suspense>

      <Suspense fallback={<PageFallback label="Loading featured pick…" />}>
        <HomeSpotlight />
      </Suspense>

      <footer className="home-footer-trust">
        <HomeTrustStrip />
      </footer>
    </div>
  );
}
