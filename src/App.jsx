import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import ExplorePage from './pages/ExplorePage.jsx';
import PlayersPage from './pages/PlayersPage.jsx';
import ClubsPage from './pages/ClubsPage.jsx';
import LeaguesPage from './pages/LeaguesPage.jsx';
import LeaguePage from './pages/LeaguePage.jsx';
import ConnectionsPage from './pages/ConnectionsPage.jsx';
import SearchPage from './pages/SearchPage.jsx';
import PlayPage from './pages/PlayPage.jsx';
import CareerGuessPage from './pages/CareerGuessPage.jsx';
import MysteryPlayerPage from './pages/MysteryPlayerPage.jsx';
import ClubMasteryPage from './pages/ClubMasteryPage.jsx';
import DailyChallengePage from './pages/DailyChallengePage.jsx';
import ToolsPage from './pages/ToolsPage.jsx';
import XiBuilderPage from './pages/XiBuilderPage.jsx';
import DreamTeamPage from './pages/DreamTeamPage.jsx';
import LearnPage from './pages/LearnPage.jsx';
import ClubGuidesPage from './pages/ClubGuidesPage.jsx';
import ClubGuidePage from './pages/ClubGuidePage.jsx';
import HistoryPage from './pages/HistoryPage.jsx';
import HistoryArticlePage from './pages/HistoryArticlePage.jsx';
import BeginnerGuidesPage from './pages/BeginnerGuidesPage.jsx';
import BeginnerGuidePage from './pages/BeginnerGuidePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import SourcesPage from './pages/SourcesPage.jsx';
import EditorialPage from './pages/EditorialPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

import { getClub, getLeague, getPlayer } from './lib/football.js';


const PlayerPage = lazy(() => import('./pages/PlayerPage.jsx'));
const ClubPage = lazy(() => import('./pages/ClubPage.jsx'));
const MyClubPage = lazy(() => import('./pages/MyClubPage.jsx'));
const DesignLabIndex = lazy(() => import('./design-lab/DesignLabIndex.jsx'));
const MatchdayHome = lazy(() => import('./design-lab/matchday/Home.jsx'));
const MatchdayPlayer = lazy(() => import('./design-lab/matchday/Player.jsx'));
const MatchdayClub = lazy(() => import('./design-lab/matchday/Club.jsx'));
const HeritageHome = lazy(() => import('./design-lab/heritage/Home.jsx'));
const HeritagePlayer = lazy(() => import('./design-lab/heritage/Player.jsx'));
const HeritageClub = lazy(() => import('./design-lab/heritage/Club.jsx'));
const NightHome = lazy(() => import('./design-lab/night/Home.jsx'));
const NightPlayer = lazy(() => import('./design-lab/night/Player.jsx'));
const NightClub = lazy(() => import('./design-lab/night/Club.jsx'));
const DesignLabCredits = lazy(() => import('./design-lab/DesignLabCredits.jsx'));
const CultureHome = lazy(() => import('./design-lab/culture/Home.jsx'));
const CulturePlayer = lazy(() => import('./design-lab/culture/Player.jsx'));
const CultureClub = lazy(() => import('./design-lab/culture/Club.jsx'));
const CultureGame = lazy(() => import('./design-lab/culture/Game.jsx'));
const CultureXi = lazy(() => import('./design-lab/culture/Xi.jsx'));

function LabRoute({ children }) {
  return <Suspense fallback={<div style={{ minHeight: '100vh', background: '#f6f7f8' }} />}>{children}</Suspense>;
}

function PageRoute({ children }) {
  return <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>{children}</Suspense>;
}

function LegacyPlayer() {
  const { id } = useParams();
  return <Navigate to={getPlayer(id) ? `/players/${id}` : '/explore/players'} replace />;
}

function LegacyClub() {
  const { id } = useParams();
  return <Navigate to={getClub(id) ? `/clubs/${id}` : '/explore/clubs'} replace />;
}

function LegacyLeague() {
  const { id } = useParams();
  return <Navigate to={getLeague(id) ? `/leagues/${id}` : '/explore/leagues'} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="design-lab" element={<LabRoute><DesignLabIndex /></LabRoute>} />
        <Route path="design-lab/matchday" element={<LabRoute><MatchdayHome /></LabRoute>} />
        <Route path="design-lab/matchday/player" element={<LabRoute><MatchdayPlayer /></LabRoute>} />
        <Route path="design-lab/matchday/club" element={<LabRoute><MatchdayClub /></LabRoute>} />
        <Route path="design-lab/heritage" element={<LabRoute><HeritageHome /></LabRoute>} />
        <Route path="design-lab/heritage/player" element={<LabRoute><HeritagePlayer /></LabRoute>} />
        <Route path="design-lab/heritage/club" element={<LabRoute><HeritageClub /></LabRoute>} />
        <Route path="design-lab/night" element={<LabRoute><NightHome /></LabRoute>} />
        <Route path="design-lab/night/player" element={<LabRoute><NightPlayer /></LabRoute>} />
        <Route path="design-lab/night/club" element={<LabRoute><NightClub /></LabRoute>} />
        <Route path="design-lab/credits" element={<LabRoute><DesignLabCredits /></LabRoute>} />
        <Route path="design-lab/culture" element={<LabRoute><CultureHome /></LabRoute>} />
        <Route path="design-lab/culture/player" element={<LabRoute><CulturePlayer /></LabRoute>} />
        <Route path="design-lab/culture/club" element={<LabRoute><CultureClub /></LabRoute>} />
        <Route path="design-lab/culture/game" element={<LabRoute><CultureGame /></LabRoute>} />
        <Route path="design-lab/culture/xi" element={<LabRoute><CultureXi /></LabRoute>} />
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="my-club" element={<PageRoute><MyClubPage /></PageRoute>} />
          <Route path="explore" element={<ExplorePage />} />
          <Route path="explore/players" element={<PlayersPage />} />
          <Route path="explore/clubs" element={<ClubsPage />} />
          <Route path="explore/leagues" element={<LeaguesPage />} />
          <Route path="players/:id" element={<PageRoute><PlayerPage /></PageRoute>} />
          <Route path="clubs/:id" element={<PageRoute><ClubPage /></PageRoute>} />
          <Route path="leagues/:id" element={<LeaguePage />} />
          <Route path="connections" element={<ConnectionsPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="play" element={<PlayPage />} />
          <Route path="play/career-guess" element={<CareerGuessPage />} />
          <Route path="play/mystery-player" element={<MysteryPlayerPage />} />
          <Route path="play/club-mastery" element={<ClubMasteryPage />} />
          <Route path="play/daily" element={<DailyChallengePage />} />
          <Route path="tools" element={<ToolsPage />} />
          <Route path="tools/xi-builder" element={<XiBuilderPage />} />
          <Route path="tools/dream-team" element={<DreamTeamPage />} />
          <Route path="learn" element={<LearnPage />} />
          <Route path="learn/club-guides" element={<ClubGuidesPage />} />
          <Route path="learn/club-guides/:slug" element={<ClubGuidePage />} />
          <Route path="learn/history" element={<HistoryPage />} />
          <Route path="learn/history/:slug" element={<HistoryArticlePage />} />
          <Route path="learn/beginners" element={<BeginnerGuidesPage />} />
          <Route path="learn/beginners/:slug" element={<BeginnerGuidePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="sources" element={<SourcesPage />} />
          <Route path="editorial" element={<EditorialPage />} />

          {/* Legacy route compatibility for the previous SPA. */}
          <Route path="browse" element={<Navigate to="/explore" replace />} />
          <Route path="teams" element={<Navigate to="/explore/clubs" replace />} />
          <Route path="leagues" element={<Navigate to="/explore/leagues" replace />} />
          <Route path="quiz" element={<Navigate to="/play" replace />} />
          <Route path="club-quiz" element={<Navigate to="/play/club-mastery" replace />} />
          <Route path="daily" element={<Navigate to="/play/daily" replace />} />
          <Route path="player/:id" element={<LegacyPlayer />} />
          <Route path="team/:id" element={<LegacyClub />} />
          <Route path="league/:id" element={<LegacyLeague />} />
          <Route path="collections/*" element={<Navigate to="/learn" replace />} />
          <Route path="learning-paths/*" element={<Navigate to="/learn" replace />} />
          <Route path="national-teams/*" element={<Navigate to="/explore" replace />} />
          <Route path="world-cup/*" element={<Navigate to="/learn/history" replace />} />
          <Route path="hubs/*" element={<Navigate to="/learn" replace />} />
          <Route path="compare/*" element={<Navigate to="/explore/players" replace />} />
          <Route path="compare-clubs/*" element={<Navigate to="/explore/clubs" replace />} />
          <Route path="saved" element={<Navigate to="/tools" replace />} />
          <Route path="profile" element={<Navigate to="/" replace />} />
          <Route path="onboarding" element={<Navigate to="/" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
