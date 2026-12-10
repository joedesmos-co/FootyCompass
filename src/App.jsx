import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import AdSenseRouteGuard from './components/layout/AdSenseRouteGuard.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';



const PlayerPage = lazy(() => import('./pages/PlayerPage.jsx'));
const ClubPage = lazy(() => import('./pages/ClubPage.jsx'));
const MyClubPage = lazy(() => import('./pages/MyClubPage.jsx'));
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const ExplorePage = lazy(() => import('./pages/ExplorePage.jsx'));
const PlayersPage = lazy(() => import('./pages/PlayersPage.jsx'));
const ClubsPage = lazy(() => import('./pages/ClubsPage.jsx'));
const LeaguesPage = lazy(() => import('./pages/LeaguesPage.jsx'));
const LeaguePage = lazy(() => import('./pages/LeaguePage.jsx'));
const ConnectionsPage = lazy(() => import('./pages/ConnectionsPage.jsx'));
const SearchPage = lazy(() => import('./pages/SearchPage.jsx'));
const PlayPage = lazy(() => import('./pages/PlayPage.jsx'));
const CareerGuessPage = lazy(() => import('./pages/CareerGuessPage.jsx'));
const MysteryPlayerPage = lazy(() => import('./pages/MysteryPlayerPage.jsx'));
const ClubMasteryPage = lazy(() => import('./pages/ClubMasteryPage.jsx'));
const CareerChallengePage = lazy(() => import('./pages/CareerChallengePage.jsx'));
const DailyChallengePage = lazy(() => import('./pages/DailyChallengePage.jsx'));
const ToolsPage = lazy(() => import('./pages/ToolsPage.jsx'));
const XiBuilderPage = lazy(() => import('./pages/XiBuilderPage.jsx'));
const DreamTeamPage = lazy(() => import('./pages/DreamTeamPage.jsx'));
const LearnPage = lazy(() => import('./pages/LearnPage.jsx'));
const ClubGuidesPage = lazy(() => import('./pages/ClubGuidesPage.jsx'));
const ClubGuidePage = lazy(() => import('./pages/ClubGuidePage.jsx'));
const HistoryPage = lazy(() => import('./pages/HistoryPage.jsx'));
const HistoryArticlePage = lazy(() => import('./pages/HistoryArticlePage.jsx'));
const BeginnerGuidesPage = lazy(() => import('./pages/BeginnerGuidesPage.jsx'));
const BeginnerGuidePage = lazy(() => import('./pages/BeginnerGuidePage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'));
const TermsPage = lazy(() => import('./pages/TermsPage.jsx'));
const SourcesPage = lazy(() => import('./pages/SourcesPage.jsx'));
const EditorialPage = lazy(() => import('./pages/EditorialPage.jsx'));
const DesignLabIndex = lazy(() => import('./design-lab/DesignLabIndex.jsx'));
const DesignLabReview = lazy(() => import('./design-lab/Review.jsx'));
const DesignLabFlair = lazy(() => import('./design-lab/flair/FlairApp.jsx'));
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
const BroadcastDirection = lazy(() => import('./design-lab/directions/Broadcast.jsx'));
const CollectionDirection = lazy(() => import('./design-lab/directions/Collection.jsx'));
const CultureDirection = lazy(() => import('./design-lab/directions/Culture.jsx'));
const ConnectionsPrototypePage = lazy(() => import('./pages/ConnectionsPrototypePage.jsx'));
const JourneyPrototypePage = lazy(() => import('./pages/JourneyPrototypePage.jsx'));
const TimeMachinePrototypePage = lazy(() => import('./pages/TimeMachinePrototypePage.jsx'));
const HeadToHeadPrototypePage = lazy(() => import('./pages/HeadToHeadPrototypePage.jsx'));
const PassportPrototypePage = lazy(() => import('./pages/PassportPrototypePage.jsx'));

function LabRoute({ children }) {
  return <Suspense fallback={<div style={{ minHeight: '100vh', background: '#f6f7f8' }} />}>{children}</Suspense>;
}

function PageRoute({ children }) {
  const fallbackHeight = typeof window !== 'undefined' ? window.__FOOTYCOMPASS_INITIAL_MAIN_HEIGHT__ : 0;
  return <Suspense fallback={<div style={{ minHeight: fallbackHeight ? `${fallbackHeight}px` : '60vh' }} />}>{children}</Suspense>;
}

function LegacyRedirect({ id, kind, fallback }) {
  const [target, setTarget] = useState(null);
  useEffect(() => {
    let alive = true;
    import('./lib/layoutIndex.js').then(({ getLayoutClub, getLayoutLeague, hasLayoutPlayer }) => {
      if (!alive) return;
      const valid = kind === 'player' ? hasLayoutPlayer(id) : kind === 'club' ? Boolean(getLayoutClub(id)) : Boolean(getLayoutLeague(id));
      setTarget(valid ? `/${kind === 'player' ? 'players' : `${kind}s`}/${id}` : fallback);
    });
    return () => { alive = false; };
  }, [id, kind, fallback]);
  return target ? <Navigate to={target} replace /> : null;
}

function LegacyPlayer() {
  const { id } = useParams();
  return <LegacyRedirect id={id} kind="player" fallback="/explore/players" />;
}

function LegacyClub() {
  const { id } = useParams();
  return <LegacyRedirect id={id} kind="club" fallback="/explore/clubs" />;
}

function LegacyLeague() {
  const { id } = useParams();
  return <LegacyRedirect id={id} kind="league" fallback="/explore/leagues" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AdSenseRouteGuard />
      <Routes>
        <Route path="design-lab" element={<LabRoute><DesignLabIndex /></LabRoute>} />
        <Route path="design-lab/review" element={<LabRoute><DesignLabReview /></LabRoute>} />
        <Route path="design-lab/flair/*" element={<LabRoute><DesignLabFlair /></LabRoute>} />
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
        <Route path="design-lab/broadcast" element={<LabRoute><BroadcastDirection /></LabRoute>} />
        <Route path="design-lab/collection" element={<LabRoute><CollectionDirection /></LabRoute>} />
        <Route path="design-lab/culture-proof" element={<LabRoute><CultureDirection /></LabRoute>} />
        <Route path="design-lab/connections" element={<LabRoute><ConnectionsPrototypePage /></LabRoute>} />
        <Route path="design-lab/journey" element={<LabRoute><JourneyPrototypePage /></LabRoute>} />
        <Route path="design-lab/time-machine" element={<LabRoute><TimeMachinePrototypePage /></LabRoute>} />
        <Route path="design-lab/head-to-head" element={<LabRoute><HeadToHeadPrototypePage /></LabRoute>} />
        <Route path="design-lab/passport" element={<LabRoute><PassportPrototypePage /></LabRoute>} />
        <Route element={<Layout />}>
          <Route index element={<PageRoute><HomePage /></PageRoute>} />
          <Route path="my-club" element={<PageRoute><MyClubPage /></PageRoute>} />
          <Route path="explore" element={<PageRoute><ExplorePage /></PageRoute>} />
          <Route path="explore/players" element={<PageRoute><PlayersPage /></PageRoute>} />
          <Route path="explore/clubs" element={<PageRoute><ClubsPage /></PageRoute>} />
          <Route path="explore/leagues" element={<PageRoute><LeaguesPage /></PageRoute>} />
          <Route path="players/:id" element={<PageRoute><PlayerPage /></PageRoute>} />
          <Route path="clubs/:id" element={<PageRoute><ClubPage /></PageRoute>} />
          <Route path="leagues/:id" element={<PageRoute><LeaguePage /></PageRoute>} />
          <Route path="connections" element={<PageRoute><ConnectionsPage /></PageRoute>} />
          <Route path="search" element={<PageRoute><SearchPage /></PageRoute>} />
          <Route path="play" element={<PageRoute><PlayPage /></PageRoute>} />
          <Route path="play/career-guess" element={<PageRoute><CareerGuessPage /></PageRoute>} />
          <Route path="play/career-guess/challenge" element={<PageRoute><CareerChallengePage /></PageRoute>} />
          <Route path="play/mystery-player" element={<PageRoute><MysteryPlayerPage /></PageRoute>} />
          <Route path="play/club-mastery" element={<PageRoute><ClubMasteryPage /></PageRoute>} />
          <Route path="play/daily" element={<PageRoute><DailyChallengePage /></PageRoute>} />
          <Route path="tools" element={<PageRoute><ToolsPage /></PageRoute>} />
          <Route path="tools/xi-builder" element={<PageRoute><XiBuilderPage /></PageRoute>} />
          <Route path="tools/dream-team" element={<PageRoute><DreamTeamPage /></PageRoute>} />
          <Route path="learn" element={<PageRoute><LearnPage /></PageRoute>} />
          <Route path="learn/club-guides" element={<PageRoute><ClubGuidesPage /></PageRoute>} />
          <Route path="learn/club-guides/:slug" element={<PageRoute><ClubGuidePage /></PageRoute>} />
          <Route path="learn/history" element={<PageRoute><HistoryPage /></PageRoute>} />
          <Route path="learn/history/:slug" element={<PageRoute><HistoryArticlePage /></PageRoute>} />
          <Route path="learn/beginners" element={<PageRoute><BeginnerGuidesPage /></PageRoute>} />
          <Route path="learn/beginners/:slug" element={<PageRoute><BeginnerGuidePage /></PageRoute>} />
          <Route path="about" element={<PageRoute><AboutPage /></PageRoute>} />
          <Route path="contact" element={<PageRoute><ContactPage /></PageRoute>} />
          <Route path="privacy" element={<PageRoute><PrivacyPage /></PageRoute>} />
          <Route path="terms" element={<PageRoute><TermsPage /></PageRoute>} />
          <Route path="sources" element={<PageRoute><SourcesPage /></PageRoute>} />
          <Route path="editorial" element={<PageRoute><EditorialPage /></PageRoute>} />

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
