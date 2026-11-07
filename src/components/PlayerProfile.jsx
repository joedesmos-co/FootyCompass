import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getManifestLeague } from '../data/contentManifest';
import { loadPlayerById } from '../data/playerStore';
import { peekTeamName } from '../data/teamStore';
import { useFavorites } from '../hooks/useFavorites';
import { useSearchIndex } from '../hooks/useSearchIndex';
import { isBrowseOnlyPlayer } from '../utils/playerEditorial';
import { buildPlayerProfileEditorial } from '../utils/playerProfileEditorial';
import { getRoleSummary } from '../utils/playerImportance';
import { isQuizEligiblePlayer } from '../utils/quizPlayerRules';
import { useRecordRecentView } from '../hooks/useRecordRecentView';
import { getRelatedPlayers, getSimilarRolePlayers, getYouMayAlsoLikePlayers } from '../utils/relatedPlayers';
import { formatPosition, getFootballAccentStyle, getLeagueDisplayName, isExternalClubStubTeam, isExternalLeagueId } from '../utils/footballDisplay';
import { isOtherClubTeamPageLinkSafe } from '../utils/externalClubBrowse';
import { formatPlayerShirtNumber, getPlayerShirtNumber } from '../utils/playerShirtNumber';
import CountryFlag from './CountryFlag';
import DataTrustNotice from './DataTrustNotice';
import ExternalStubNotice from './ExternalStubNotice';
import FavoriteButton from './FavoriteButton';
import PageFallback from './PageFallback';
import PlayerVisual from './PlayerVisual';
import ProfileStatStrip from './ProfileStatStrip';
import PositionLabel from './PositionLabel';
import RelatedPlayersSection from './RelatedPlayersSection';
import ShareButton from './ShareButton';
import EntityRelatedNav from './EntityRelatedNav';
import ProfileKeepExploring from './ProfileKeepExploring';
import { applyPageSeo, buildPlayerSeoDescription, buildPlayerSeoTitle } from '../utils/seoCtr.js';
import { canonicalUrlForPath } from '../utils/brand.js';
import BreadcrumbNav from './BreadcrumbNav';
import CollectionStudyReturnBar from './CollectionStudyReturnBar';
import { FIELD_CLUB, FIELD_LEAGUE, FIELD_NATIONALITY, FIELD_NATIONAL_TEAM, FIELD_POSITION, NAME_CLUB_QUIZ, linkNationalityPlayers } from '../utils/entityCopy.js';

function normalizeLabel(value) { return String(value ?? '').trim(); }
function pickFirstPresent(...values) { for (const v of values) { const t = normalizeLabel(v); if (t) return t; } return ''; }
function toTagList(value, max = 8) {
  const raw = String(value ?? '').trim();
  if (!raw) return [];
  const parts = raw.split(/[·•,;|/]/g).map(p => p.trim()).filter(Boolean);
  const uniq = []; const seen = new Set();
  for (const p of parts) { const key = p.toLowerCase(); if (seen.has(key)) continue; seen.add(key); uniq.push(p); if (uniq.length >= max) break; }
  return uniq;
}
function toStringList(value, max = 12) {
  if (!value) return [];
  if (Array.isArray(value)) return value.map(v => String(v).trim()).filter(Boolean).slice(0, max);
  return toTagList(value, max);
}

export default function PlayerProfile() {
  const { playerId } = useParams();
  const [playerState, setPlayerState] = useState(() => ({ playerId: null, status: 'loading', player: null }));

  useEffect(() => {
    let cancelled = false;
    loadPlayerById(playerId).then((p) => {
      if (cancelled) return;
      setPlayerState({ playerId, status: p ? 'ready' : 'not-found', player: p ?? null });
    }).catch(() => {
      if (cancelled) return;
      setPlayerState({ playerId, status: 'error', player: null });
    });
    return () => { cancelled = true; };
  }, [playerId]);

  const player = playerState.playerId === playerId ? playerState.player : null;
  const playerStatus = playerState.playerId === playerId ? playerState.status : 'loading';

  useRecordRecentView('player', player?.id);

  const { isPlayerSaved, togglePlayer } = useFavorites();
  const [teamBundle, setTeamBundle] = useState(() => ({ teamId: null, team: null, pool: [] }));

  useEffect(() => {
    if (!player?.teamId) return undefined;
    let cancelled = false;
    import('../data/sampleData.js').then((mod) => {
      if (cancelled) return;
      setTeamBundle({ teamId: player.teamId, team: mod.getTeamById(player.teamId) ?? null, pool: mod.getPlayersForTeam(player.teamId) ?? [] });
    });
    return () => { cancelled = true; };
  }, [player?.teamId]);

  const teamContext = teamBundle.teamId === player?.teamId ? teamBundle.team : null;
  const teamMatePool = teamBundle.teamId === player?.teamId ? teamBundle.pool : [];

  const { index: searchIndex, status: searchIndexStatus } = useSearchIndex();
  const relatedPool = useMemo(() => {
    if (searchIndexStatus === 'ready' && searchIndex?.players?.length) return searchIndex.players;
    return teamMatePool;
  }, [searchIndexStatus, searchIndex, teamMatePool]);

  const relatedPlayers = useMemo(() => (player ? getRelatedPlayers(player, { pool: relatedPool }) : []), [player, relatedPool]);
  const similarRolePlayers = useMemo(() => (player ? getSimilarRolePlayers(player, { pool: relatedPool }) : []), [player, relatedPool]);
  const alsoLikePlayers = useMemo(() => (player ? getYouMayAlsoLikePlayers(player, { pool: relatedPool }) : []), [player, relatedPool]);

  useEffect(() => {
    if (!player) return undefined;
    const canonical = canonicalUrlForPath(`/player/${player.id}`);
    const teamName = player?._teamName ?? peekTeamName(player.teamId) ?? 'Unknown';
    applyPageSeo({
      title: `${player.name} · FootyCompass`,
      description: `Explore ${player.name}: club, position, nationality, career details, and quizzes.`,
      canonicalUrl: canonical,
      robots: 'index,follow',
    });
  }, [player]);

  if (playerStatus === 'loading') return <PageFallback label="Loading player…" />;
  if (playerStatus === 'not-found' || !player) return (
    <div className="v2-page"><div className="v2-container" style={{ padding: '4rem 0' }}>
      <h1 className="v2-h1">Player not found</h1>
      <p className="v2-p">We could not find that player in FootyCompass.</p>
      <Link to="/browse" className="v2-btn v2-btn--secondary">Back to browse</Link>
    </div></div>
  );

  const saved = isPlayerSaved(player.id);
  const teamName = player?._teamName ?? peekTeamName(player.teamId);
  const leagueName = player.leagueId ? (getManifestLeague(player.leagueId)?.name ?? 'Unknown') : 'Unknown';
  const browseOnly = isBrowseOnlyPlayer(player);
  const quizReady = isQuizEligiblePlayer(player);
  const shirtNumber = formatPlayerShirtNumber(getPlayerShirtNumber(player));
  const age = player.age ?? '';
  const position = formatPosition(player.position);
  const nationality = player.nationality || '—';
  const careerHistory = Array.isArray(player.careerHistory) ? player.careerHistory : [];
  const strengths = toStringList(player.strengths ?? player.keyStrengths ?? player.signatureStrengths, 10);
  const honors = toStringList(player.honors ?? player.honours ?? player.trophies, 12);
  const playStyleTags = toTagList(player.playingStyle, 7);
  const playStyleSummary = player.playStyleSummary || player.styleSummary || '';
  const profileEditorial = buildPlayerProfileEditorial(player, { teamName, leagueName, team: teamContext });
  const roleSummary = getRoleSummary(player);
  const hasStrengths = strengths.length > 0;
  const hasHonors = honors.length > 0;
  const accentStyle = getFootballAccentStyle(player);

  return (
    <div className="v2-page">
      <div className="v2-container">
        <div className="v2-section" style={{ marginTop: '1rem' }}>
          <BreadcrumbNav items={[{ label: 'Home', to: '/' }, { label: 'Browse', to: '/browse' }, { label: player.name }]} />
        </div>

        <header className="v2-profile-hero" style={accentStyle}>
          <div className="v2-profile-hero__image">
            <PlayerVisual player={player} size="profile" priority showCredit shirtNumber={shirtNumber} />
          </div>
          <div className="v2-profile-hero__content">
            <h1 className="v2-profile-hero__title">{player.name}</h1>
            <p className="v2-profile-hero__sub">
              {position} · {teamName !== 'Unknown' ? teamName : '—'} · {nationality}
            </p>
            {profileEditorial.heroLede ? <p className="v2-p v2-p--lead" style={{ margin: '0.5rem 0' }}>{profileEditorial.heroLede}</p> : null}
            <div className="v2-profile-hero__actions">
              <FavoriteButton itemName={player.name} saved={saved} onToggle={() => togglePlayer(player.id)} />
              {quizReady ? <Link to="/quiz" className="v2-btn v2-btn--primary v2-btn--sm">Player quiz</Link> : null}
              {quizReady && teamName !== 'Unknown' ? <Link to={`/quiz?team=${player.teamId}`} className="v2-btn v2-btn--secondary v2-btn--sm">Squad quiz</Link> : null}
            </div>
          </div>
        </header>

        <div className="v2-stat-grid">
          {teamName !== 'Unknown' ? <div className="v2-stat"><p className="v2-stat__value">{teamName}</p><p className="v2-stat__label">Club</p></div> : null}
          {leagueName !== 'Unknown' ? <div className="v2-stat"><p className="v2-stat__value">{leagueName}</p><p className="v2-stat__label">League</p></div> : null}
          {position ? <div className="v2-stat"><p className="v2-stat__value">{position}</p><p className="v2-stat__label">Position</p></div> : null}
          {age ? <div className="v2-stat"><p className="v2-stat__value">{age}</p><p className="v2-stat__label">Age</p></div> : null}
          {shirtNumber ? <div className="v2-stat"><p className="v2-stat__value">{shirtNumber}</p><p className="v2-stat__label">Shirt #</p></div> : null}
        </div>

        {profileEditorial.showAbout ? (
          <section className="v2-section">
            <div className="v2-section__header"><h2 className="v2-section__title">About</h2></div>
            <p className="v2-p">{profileEditorial.about}</p>
          </section>
        ) : null}

        {playStyleTags.length > 0 || playStyleSummary ? (
          <section className="v2-section">
            <div className="v2-section__header"><h2 className="v2-section__title">How they play</h2></div>
            {playStyleTags.length > 0 ? (
              <div className="v2-flex v2-gap-sm v2-mb-md" style={{ flexWrap: 'wrap' }}>
                {playStyleTags.map(tag => <span key={tag} className="v2-btn v2-btn--sm" style={{ background: '#1d1d20', cursor: 'default' }}>{tag}</span>)}
              </div>
            ) : null}
            {playStyleSummary ? <p className="v2-p">{playStyleSummary}</p> : null}
          </section>
        ) : null}

        {hasStrengths ? (
          <section className="v2-section">
            <div className="v2-section__header"><h2 className="v2-section__title">Strengths</h2></div>
            <div className="v2-flex v2-gap-sm" style={{ flexWrap: 'wrap' }}>
              {strengths.map(s => <span key={s} className="v2-btn v2-btn--sm" style={{ background: '#1d1d20', cursor: 'default' }}>{s}</span>)}
            </div>
          </section>
        ) : null}

        {careerHistory.length > 0 ? (
          <section className="v2-section">
            <div className="v2-section__header"><h2 className="v2-section__title">Career path</h2></div>
            <div className="v2-grid v2-grid--2">
              {careerHistory.map((stop, i) => (
                <div key={i} className="v2-card">
                  <h3 className="v2-card__title">{stop.club}</h3>
                  <p className="v2-card__meta">{stop.years}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {hasHonors ? (
          <section className="v2-section">
            <div className="v2-section__header"><h2 className="v2-section__title">Honors</h2></div>
            <ul className="v2-designed-section" style={{ listStyle: 'none', padding: 0 }}>
              {honors.map(h => <li key={h} className="v2-p" style={{ marginBottom: '0.25rem' }}>· {h}</li>)}
            </ul>
          </section>
        ) : null}

        <RelatedPlayersSection relatedPlayers={relatedPlayers} similarRolePlayers={similarRolePlayers} alsoLikePlayers={alsoLikePlayers} loading={false} />
      </div>
    </div>
  );
}
