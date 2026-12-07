import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import App from './App.jsx';

// Keep the prerendered HTML visible while the initial route module and its
// data load. This lets the static hero/text paint before hydration and avoids
// replacing a full page with a Suspense fallback.
// Preserve the prerendered page height while the initial route module loads.
if (typeof window !== 'undefined') {
  window.__FOOTYCOMPASS_INITIAL_MAIN_HEIGHT__ = document.querySelector('main')?.offsetHeight || 0;
}

async function preloadInitialRoute() {
  const path = window.location.pathname;
  try {
    if (path === '/') return await import('./pages/HomePage.jsx');
    if (path.startsWith('/players/')) {
      const playerId = decodeURIComponent(path.split('/')[2] || '');
      const page = await import('./pages/PlayerPage.jsx');
      if (playerId) {
        await import('./lib/playerProfileData.js').then((module) => module.preloadPlayerProfile(playerId));
        await import('./lib/playerStatsShards.js').then((module) => module.preloadPlayerStats(playerId));
      }
      return page;
    }
    if (path.startsWith('/clubs/')) {
      const clubId = decodeURIComponent(path.split('/')[2] || '');
      const page = await import('./pages/ClubPage.jsx');
      if (clubId) await import('./lib/clubProfileData.js').then((module) => module.preloadClubProfile(clubId));
      return page;
    }
    if (path === '/explore/players') return await import('./pages/PlayersPage.jsx');
    if (path === '/explore/clubs') return await import('./pages/ClubsPage.jsx');
    if (path === '/explore/leagues' || path.startsWith('/leagues/')) return await import('./pages/LeaguePage.jsx');
    if (path === '/my-club') return await import('./pages/MyClubPage.jsx');
    if (path === '/play/daily') return await import('./pages/DailyChallengePage.jsx');
    if (path === '/play/career-guess') return await import('./pages/CareerGuessPage.jsx');
    if (path === '/play/career-guess/challenge') return await import('./pages/CareerChallengePage.jsx');
    if (path === '/play/mystery-player') return await import('./pages/MysteryPlayerPage.jsx');
    if (path === '/play/club-mastery') return await import('./pages/ClubMasteryPage.jsx');
    if (path === '/play') return await import('./pages/PlayPage.jsx');
    if (path === '/tools/xi-builder') return await import('./pages/XiBuilderPage.jsx');
    if (path === '/tools/dream-team') return await import('./pages/DreamTeamPage.jsx');
    if (path === '/tools') return await import('./pages/ToolsPage.jsx');
    if (path === '/learn/club-guides') return await import('./pages/ClubGuidesPage.jsx');
    if (path.startsWith('/learn/club-guides/')) return await import('./pages/ClubGuidePage.jsx');
    if (path.startsWith('/learn/history/')) return await import('./pages/HistoryArticlePage.jsx');
    if (path.startsWith('/learn/beginners/')) return await import('./pages/BeginnerGuidePage.jsx');
    if (path === '/learn/history') return await import('./pages/HistoryPage.jsx');
    if (path === '/learn/beginners') return await import('./pages/BeginnerGuidesPage.jsx');
    if (path === '/learn') return await import('./pages/LearnPage.jsx');
    if (path === '/search') return await import('./pages/SearchPage.jsx');
    if (path === '/connections') return await import('./pages/ConnectionsPage.jsx');
  } catch {
    // The router's own Suspense fallback remains as a safety net.
  }
  return null;
}

function start() {
  preloadInitialRoute().finally(() => {
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });
}

// Let the prerendered page paint for two frames, then hydrate. Waiting for
// every image/font made interactive controls unresponsive for too long.
const scheduleStart = () => requestAnimationFrame(() => requestAnimationFrame(start));
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleStart, { once: true });
else scheduleStart();

// Never let a pre-hydration click silently do nothing.
const hydrationStatus = document.getElementById('hydration-status');
document.addEventListener('click', (event) => {
  if (window.__FOOTYCOMPASS_READY__ === true) return;
  const control = event.target.closest('button, [role="tab"], input, select');
  if (!control) return;
  event.preventDefault();
  event.stopPropagation();
  if (hydrationStatus) {
    hydrationStatus.textContent = 'Loading interactive controls…';
    hydrationStatus.dataset.visible = 'true';
    window.setTimeout(() => { hydrationStatus.dataset.visible = 'false'; }, 2500);
  }
}, true);
