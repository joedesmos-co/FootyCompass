import { Link, useParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Badge from '../components/ui/Badge.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import PlayerRow from '../components/ui/PlayerRow.jsx';
import ShareButton from '../components/ui/ShareButton.jsx';
import HonourList from '../components/football/HonourList.jsx';
import { CoverageNote, SourceNote } from '../components/football/CoverageNote.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import {
  formatSpellRange,
  getClub,
  getClubPlayers,
  getClubHonours,
  getLeague,
  hasClubProfile,
  roleLabel,
} from '../lib/football.js';
import { getClubGuide, rivalries } from '../content/articles.js';
import { getClubMasteryClubs } from '../lib/games.js';
import styles from '../styles/profile.module.css';

const ROLE_ORDER = ['GK', 'DF', 'MF', 'FW'];

export default function ClubPage() {
  const { id } = useParams();
  const club = getClub(id);
  if (!club) return <NotFoundPage />;
  const supported = hasClubProfile(club);
  const league = getLeague(club.leagueId);
  const players = getClubPlayers(club);
  const guide = getClubGuide(club.id);
  const clubRivalries = rivalries[club.id] || [];
  const mastery = getClubMasteryClubs().some((item) => item.id === club.id);
  const topHonour = club.honours?.[0];

  const groupByRole = ROLE_ORDER.map((role) => ({
    role,
    players: players.filter((player) => player.role === role),
  })).filter((group) => group.players.length);

  const sportsLd = {
    '@context': 'https://schema.org',
    '@type': 'SportsTeam',
    name: club.name,
    sport: 'Association football',
    url: `https://footycompass.com/clubs/${club.id}`,
    foundingDate: club.foundedYear ? String(club.foundedYear) : undefined,
    location: club.city ? { '@type': 'Place', name: club.city, address: { '@type': 'PostalAddress', addressCountry: club.country || undefined } } : undefined,
    memberOf: league ? { '@type': 'SportsOrganization', name: league.name } : undefined,
    sameAs: [club.source?.wikidata].filter(Boolean),
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://footycompass.com/' },
      { '@type': 'ListItem', position: 2, name: 'Explore', item: 'https://footycompass.com/explore' },
      { '@type': 'ListItem', position: 3, name: 'Clubs', item: 'https://footycompass.com/explore/clubs' },
      { '@type': 'ListItem', position: 4, name: club.name, item: `https://footycompass.com/clubs/${club.id}` },
    ],
  };

  return (
    <>
      <Seo
        title={`${club.name} — history, honours and players`}
        description={`Explore ${club.name}: ${[club.leagueName, club.stadium, club.country].filter(Boolean).join(', ')}. Honours, rivalries, legends and ${club.playerCount} players in FootyCompass coverage.`}
        path={`/clubs/${club.id}`}
        type="profile"
        noindex={!supported}
        jsonLd={[sportsLd, breadcrumbLd]}
      />

      <header className={styles.profileHero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Explore', href: '/explore' }, { label: 'Clubs', href: '/explore/clubs' }, { label: club.name }]} />
          <div className={styles.profileHeroGrid}>
            <div className={styles.profileHeroCopy}>
              <div className={styles.profileEyebrowRow}>
                <span className="eyebrow">Club profile</span>
                {club.leagueName ? <Badge tone="outline">{club.leagueName}</Badge> : <Badge tone="ghost">League not recorded</Badge>}
              </div>
              <h1 className={styles.profileTitle}>{club.name}</h1>
              <div className={styles.profileMeta}>
                {[club.city, club.country].filter(Boolean).length ? <span>{[club.city, club.country].filter(Boolean).join(', ')}</span> : null}
                {club.stadium ? <><span className={styles.profileMetaDot} aria-hidden="true" /><span>{club.stadium}</span></> : null}
                {club.foundedYear ? <><span className={styles.profileMetaDot} aria-hidden="true" /><span>Founded {club.foundedYear}</span></> : null}
              </div>
              <p className={styles.profileLede}>
                {club.name} is a football club {club.country ? `from ${club.country}` : 'in our dataset'} with {club.playerCount} players in FootyCompass coverage. {topHonour ? `${topHonour.count} ${topHonour.competition} ${topHonour.count === 1 ? 'title is' : 'titles are'} recorded in our source, alongside the career links below.` : 'Our source does not currently record a major title for this club in the competitions we track.'}
              </p>
              <div className={styles.profileActions}>
                {guide ? <Link to={guide.href} className={styles.primaryAction}>Read the fan guide</Link> : <Link to="/learn/club-guides" className={styles.primaryAction}>Browse club guides</Link>}
                {mastery ? <Link to="/play/club-mastery" className={styles.secondaryAction}>Play Club Mastery →</Link> : null}
                <ShareButton title={`${club.name} on FootyCompass`} path={`/clubs/${club.id}`} />
              </div>
            </div>
            <div className={styles.profileHeroMark}>
              <ClubMark club={club} size={168} />
              <div className={styles.profileFacts}>
                <div><span>League</span><strong>{league ? <Link to={`/leagues/${league.id}`}>{league.name}</Link> : club.leagueName || 'Not recorded'}</strong></div>
                <div><span>Ground</span><strong>{club.stadium || 'Not recorded'}</strong></div>
                <div><span>Players in coverage</span><strong>{club.playerCount}</strong></div>
                <div><span>Recorded honours</span><strong>{club.honours?.length || 0} competitions</strong></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className={styles.profileSection}>
        <div className="container">
          <CoverageNote count={club.playerCount} label="players in coverage">
            {!supported ? 'This club does not meet our profile coverage threshold (four players, or a guide, rivalry or recorded honour), so the page is limited and excluded from search indexing.' : null}
          </CoverageNote>
        </div>
      </section>

      <section className={styles.profileSection}>
        <div className={`container ${styles.profileColumns}`}>
          <div className={styles.profileMain}>
            <div className={styles.blockHead}>
              <div>
                <span className="eyebrow">Coverage snapshot</span>
                <h2>The players whose careers pass through.</h2>
              </div>
              <span className={styles.blockCount}>{club.playerCount} players</span>
            </div>
            {groupByRole.length ? (
              <div className={styles.roleGroups}>
                {groupByRole.map((group) => (
                  <div key={group.role} className={styles.roleGroup}>
                    <h3 className={styles.roleGroupTitle}>{roleLabel(group.role)} <span>{group.players.length}</span></h3>
                    <div className={styles.roleGroupList}>
                      {group.players.map((player) => {
                        const spell = player.spells.find((item) => item.clubId === club.id);
                        return <PlayerRow key={player.id} player={player} showClub={false} aside={formatSpellRange(spell)} />;
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className={styles.blockNote}>No players in the current dataset are linked to this club.</p>
            )}
            <p className={styles.blockNote}>This is a snapshot of our source, not a live squad list. A player’s presence means a documented career spell, not necessarily a current registration.</p>

            {guide ? (
              <div className={styles.guideTeaser}>
                <span className="eyebrow">Club fan guide</span>
                <h2>{guide.title}</h2>
                <p>{guide.dek}</p>
                <Link to={guide.href} className={styles.textLink}>Read the guide →</Link>
              </div>
            ) : null}
          </div>

          <aside className={styles.profileSide}>
            <div className={styles.sideBlock}>
              <span className="eyebrow">Honours recorded</span>
              <h2 className={styles.sideTitle}>Titles, not tall tales.</h2>
              <HonourList honours={getClubHonours(club)} kind="club" limit={8} />
            </div>

            {clubRivalries.length ? (
              <div className={styles.sideBlock}>
                <span className="eyebrow">Rivalries</span>
                <ul className={styles.rivalryList}>
                  {clubRivalries.map((rivalry) => {
                    const opponent = getClub(rivalry.opponentId);
                    return (
                      <li key={rivalry.name}>
                        <strong>{rivalry.name}</strong>
                        <p>{rivalry.description}</p>
                        <span>
                          {opponent && hasClubProfile(opponent) ? <Link to={`/clubs/${opponent.id}`}>Opponent profile →</Link> : <span className={styles.muted}>Opponent not in coverage</span>}
                          {' · '}
                          <a href={rivalry.source} target="_blank" rel="noreferrer">Source</a>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}

            <div className={styles.sideBlock}>
              <span className="eyebrow">Build with this club</span>
              <h2 className={styles.sideTitle}>A lineup starts here.</h2>
              <p className={styles.sideCopy}>Use the club filter in the Starting XI builder, or start a dream team with this club’s legends.</p>
              <div className={styles.sideActions}>
                <Link to={`/tools/xi-builder?club=${club.id}`} className={styles.primaryAction}>Open XI Builder</Link>
                <Link to={`/tools/dream-team?club=${club.id}`} className={styles.secondaryAction}>Dream Team →</Link>
              </div>
            </div>

            <SourceNote entity={club} extra={<p>{club.fullName && club.fullName !== club.name ? `Source label: ${club.fullName}.` : ''}</p>} />
          </aside>
        </div>
      </section>

      <section className={styles.profileNext}>
        <div className={`container ${styles.profileNextGrid}`}>
          <div>
            <span className="eyebrow">Keep exploring</span>
            <h2>Follow the next thread.</h2>
          </div>
          <div className={styles.nextLinks}>
            {league ? <Link to={`/leagues/${league.id}`}>{league.name} →</Link> : null}
            <Link to="/explore/clubs">All clubs →</Link>
            <Link to="/connections">Connection explorer →</Link>
            <Link to="/play/club-mastery">Club Mastery →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
