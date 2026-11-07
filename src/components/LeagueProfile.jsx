import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLeagueShard } from '../hooks/useLeagueShard';
import { getClubQuizPlayHref } from '../data/clubQuizCategories';
import { getQuizEligiblePlayers } from '../utils/quizEligibility';
import { formatCountryLabel, getLeagueDisplayName, isExternalLeagueId } from '../utils/footballDisplay';
import { formatLeagueIdentityTags, truncateLeagueText } from '../utils/leagueIdentity';
import LeagueBadge from './LeagueBadge';
import LeagueClubChip from './LeagueClubChip';
import PageFallback from './PageFallback';
import PlayerVisual from './PlayerVisual';
import { peekTeamName } from '../data/teamStore';
import { canonicalUrlForPath } from '../utils/brand.js';
import BreadcrumbNav from './BreadcrumbNav';

export default function LeagueProfile() {
  const { leagueId } = useParams();
  const { shard, status } = useLeagueShard(leagueId);

  useEffect(() => {
    if (status !== 'ready' || !shard) return;
    const canonical = canonicalUrlForPath(`/league/${leagueId}`);
    applyPageSeo({
      title: `${shard.league.name} · FootyCompass`,
      description: `Explore ${shard.league.name}: clubs, players, and quizzes.`,
      canonicalUrl: canonical,
      robots: 'index,follow',
    });
  }, [leagueId, shard, status]);

  if (status === 'loading') return <PageFallback label="Loading league…" />;
  if (status === 'error' || !shard) return (
    <div className="v2-page"><div className="v2-container" style={{ padding: '4rem 0' }}>
      <h1 className="v2-h1">League not found</h1>
      <p className="v2-p">We could not find that league in FootyCompass.</p>
      <Link to="/leagues" className="v2-btn v2-btn--secondary">Back to leagues</Link>
    </div></div>
  );

  const league = shard.league;
  const leagueTeams = shard.teams ?? [];
  const leaguePlayers = shard.players ?? [];
  const quizReadyPlayers = getQuizEligiblePlayers(leaguePlayers);
  const identityTags = formatLeagueIdentityTags(league.id);
  const leagueDescription = truncateLeagueText(league.description, 280);
  const playstyleLine = truncateLeagueText(league.styleOfPlay, 200);
  const topTier = true; // Simplify for v2
  const hasLeagueQuiz = quizReadyPlayers.length > 0;

  return (
    <div className="v2-page">
      <div className="v2-container">
        <div className="v2-section" style={{ marginTop: '1rem' }}>
          <BreadcrumbNav items={[{ label: 'Home', to: '/' }, { label: 'Leagues', to: '/leagues' }, { label: league.name }]} />
        </div>

        <header className="v2-profile-hero">
          <div className="v2-img-box v2-img-box--crest-lg">
            <LeagueBadge league={league} size="profile" />
          </div>
          <div className="v2-profile-hero__content">
            <p className="v2-profile-hero__sub">{formatCountryLabel(league.country)}</p>
            <h1 className="v2-profile-hero__title">{getLeagueDisplayName(league)}</h1>
            {leagueDescription ? <p className="v2-p v2-p--lead" style={{ margin: '0.5rem 0' }}>{leagueDescription}</p> : null}
            {playstyleLine ? <p className="v2-p">{playstyleLine}</p> : null}
            {identityTags.length > 0 ? (
              <div className="v2-flex v2-gap-sm" style={{ flexWrap: 'wrap', marginTop: '0.5rem' }}>
                {identityTags.map(({ key, label }) => <span key={key} className="v2-btn v2-btn--sm" style={{ background: '#1d1d20', cursor: 'default' }}>{label}</span>)}
              </div>
            ) : null}
            <div className="v2-profile-hero__actions">
              {hasLeagueQuiz ? <Link to={`/quiz?league=${league.id}`} className="v2-btn v2-btn--primary v2-btn--sm">Start league quiz</Link> : null}
              <Link to={getClubQuizPlayHref('league', { leagueId: league.id })} className="v2-btn v2-btn--secondary v2-btn--sm">Club league quiz</Link>
              <Link to={getClubQuizPlayHref('stadium', { leagueId: league.id })} className="v2-btn v2-btn--secondary v2-btn--sm">Stadium quiz</Link>
            </div>
          </div>
        </header>

        <div className="v2-stat-grid">
          <div className="v2-stat"><p className="v2-stat__value">{leagueTeams.length}</p><p className="v2-stat__label">Clubs</p></div>
          <div className="v2-stat"><p className="v2-stat__value">{leaguePlayers.length}</p><p className="v2-stat__label">Players</p></div>
          <div className="v2-stat"><p className="v2-stat__value">{quizReadyPlayers.length}</p><p className="v2-stat__label">Quiz ready</p></div>
        </div>

        {leagueTeams.length > 0 ? (
          <section className="v2-section">
            <div className="v2-section__header"><h2 className="v2-section__title">Clubs</h2></div>
            <div className="v2-grid v2-grid--4">
              {leagueTeams.map(t => (
                <Link key={t.id} to={`/team/${t.id}`} className="v2-card">
                  <h3 className="v2-card__title">{t.name}</h3>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {leaguePlayers.length > 0 ? (
          <section className="v2-section">
            <div className="v2-section__header"><h2 className="v2-section__title">Top players</h2></div>
            <div className="v2-grid v2-grid--4">
              {leaguePlayers.slice(0, 12).map(p => (
                <Link key={p.id} to={`/player/${p.id}`} className="v2-card">
                  <h3 className="v2-card__title">{p.name}</h3>
                  <p className="v2-card__meta">{p.position}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
