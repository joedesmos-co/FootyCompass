import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { hasExternalLeagueShard, useLeagueShard } from '../hooks/useLeagueShard';
import { useFavorites } from '../hooks/useFavorites';
import { useRecordRecentView } from '../hooks/useRecordRecentView';
import { getPlayableQuizPlayers } from '../utils/quizEligibility';
import { QUIZ_MIN_SESSION_POOL } from '../utils/quizSession';
import { formatClubIdentityTags } from '../utils/clubIdentity';
import { useQuizRegistry } from '../hooks/useQuizRegistry';
import { buildTeamKeyPlayerCards } from '../utils/teamPageUtils';
import { formatCountryLabel, formatPosition, getFootballAccentStyle, getLeagueDisplayName, isExternalClubStubTeam } from '../utils/footballDisplay';
import TeamBadge from './TeamBadge';
import TeamSquadView from './TeamSquadView';
import { getTeamProfileEditorial } from '../utils/teamProfileDisplay';
import { canonicalUrlForPath } from '../utils/brand.js';
import BreadcrumbNav from './BreadcrumbNav';
import EntityRelatedNav from './EntityRelatedNav';
import ProfileKeepExploring from './ProfileKeepExploring';
import { getClubQuizPlayHref } from '../data/clubQuizCategories';
import { getQuizThemeIdForLeague, getQuizThemePlayHref } from '../data/quizThemes';

export default function TeamProfile() {
  const { teamId } = useParams();
  const [team, setTeam] = useState(null);
  const [roster, setRoster] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    import('../data/sampleData.js').then((mod) => {
      if (cancelled) return;
      const t = mod.getTeamById(teamId);
      setTeam(t ?? null);
      setRoster(t ? mod.getPlayersForTeam(teamId) ?? [] : []);
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [teamId]);

  const { isTeamSaved, toggleTeam } = useFavorites();
  useRecordRecentView('team', team?.id);

  const isExternalStub = team ? isExternalClubStubTeam(team) : false;
  const leagueName = team?.leagueId ? getLeagueDisplayName({ id: team.leagueId }) : 'Unknown';
  const identityTags = team ? formatClubIdentityTags(team.identityTags) : [];
  const saved = team ? isTeamSaved(team.id) : false;
  const accentStyle = team ? getFootballAccentStyle(team) : undefined;
  const keyPlayerCards = team ? buildTeamKeyPlayerCards(team, roster) : [];
  const teamEditorial = team ? getTeamProfileEditorial(team) : { hasStory: false, hasPremiumOverlay: false };
  const cultureLine = team ? (team.fanGuide || team.shortHistory || '').slice(0, 200) : '';
  const profileSubline = team?.founded ? `Est. ${team.founded}` : '';

  useEffect(() => {
    if (!team) return undefined;
    const canonical = canonicalUrlForPath(`/team/${team.id}`);
    applyPageSeo({
      title: `${team.name} · FootyCompass`,
      description: `Explore ${team.name}: squad, identity, rivalries, and quizzes.`,
      canonicalUrl: canonical,
      robots: 'index,follow',
    });
  }, [team]);

  if (loading) return <PageFallback label="Loading club…" />;
  if (!team) return (
    <div className="v2-page"><div className="v2-container" style={{ padding: '4rem 0' }}>
      <h1 className="v2-h1">Club not found</h1>
      <p className="v2-p">We could not find that club in FootyCompass.</p>
      <Link to="/teams" className="v2-btn v2-btn--secondary">Back to clubs</Link>
    </div></div>
  );

  const primaryClubQuizHref = getClubQuizPlayHref('league', { leagueId: team.leagueId });

  return (
    <div className="v2-page">
      <div className="v2-container">
        <div className="v2-section" style={{ marginTop: '1rem' }}>
          <BreadcrumbNav items={[{ label: 'Home', to: '/' }, { label: 'Clubs', to: '/teams' }, { label: team.name }]} />
        </div>

        <header className="v2-profile-hero" style={accentStyle}>
          <div className="v2-img-box v2-img-box--crest-lg">
            <TeamBadge team={team} size="profile" />
          </div>
          <div className="v2-profile-hero__content">
            <p className="v2-profile-hero__sub">{team.leagueId ? getLeagueDisplayName({ id: team.leagueId }) : 'Unknown'}</p>
            <h1 className="v2-profile-hero__title">{team.name}</h1>
            {cultureLine ? <p className="v2-p v2-p--lead" style={{ margin: '0.5rem 0' }}>{cultureLine}</p> : null}
            {identityTags.length > 0 ? (
              <div className="v2-flex v2-gap-sm" style={{ flexWrap: 'wrap', marginTop: '0.5rem' }}>
                {identityTags.map(({ key, label }) => <span key={key} className="v2-btn v2-btn--sm" style={{ background: '#1d1d20', cursor: 'default' }}>{label}</span>)}
              </div>
            ) : null}
            <div className="v2-profile-hero__actions">
              <FavoriteButton itemName={team.name} saved={saved} onToggle={() => toggleTeam(team.id)} />
              {primaryClubQuizHref ? <Link to={primaryClubQuizHref} className="v2-btn v2-btn--primary v2-btn--sm">Start club quiz</Link> : null}
              {roster.length > 0 ? <Link to={`/quiz?team=${team.id}`} className="v2-btn v2-btn--secondary v2-btn--sm">Squad player quiz</Link> : null}
            </div>
          </div>
        </header>

        <div className="v2-stat-grid">
          {team.country ? <div className="v2-stat"><p className="v2-stat__value">{formatCountryLabel(team.country)}</p><p className="v2-stat__label">Country</p></div> : null}
          {team.stadium ? <div className="v2-stat"><p className="v2-stat__value">{team.stadium}</p><p className="v2-stat__label">Stadium</p></div> : null}
          {team.founded ? <div className="v2-stat"><p className="v2-stat__value">{team.founded}</p><p className="v2-stat__label">Founded</p></div> : null}
          {roster.length > 0 ? <div className="v2-stat"><p className="v2-stat__value">{roster.length}</p><p className="v2-stat__label">Squad size</p></div> : null}
        </div>

        {team.rivals && team.rivals.length > 0 ? (
          <section className="v2-section">
            <div className="v2-section__header"><h2 className="v2-section__title">Rivals</h2></div>
            <p className="v2-p">{team.rivals.join(', ')}</p>
          </section>
        ) : null}

        {team.legends && team.legends.length > 0 ? (
          <section className="v2-section">
            <div className="v2-section__header"><h2 className="v2-section__title">Legends</h2></div>
            <p className="v2-p">{team.legends.slice(0, 5).join(', ')}</p>
          </section>
        ) : null}

        {keyPlayerCards.length > 0 ? (
          <section className="v2-section">
            <div className="v2-section__header"><h2 className="v2-section__title">Key players</h2></div>
            <div className="v2-grid v2-grid--3">
              {keyPlayerCards.map((kp, i) => (
                <Link key={i} to={`/player/${kp.playerId}`} className="v2-card">
                  <h3 className="v2-card__title">{kp.name}</h3>
                  <p className="v2-card__meta">{kp.position}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {roster.length > 0 ? (
          <section className="v2-section">
            <div className="v2-section__header"><h2 className="v2-section__title">Squad</h2></div>
            <TeamSquadView roster={roster} />
          </section>
        ) : null}
      </div>
    </div>
  );
}
