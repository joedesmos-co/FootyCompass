import { Link, useParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Badge from '../components/ui/Badge.jsx';
import PlayerMark from '../components/ui/PlayerMark.jsx';
import PlayerRow from '../components/ui/PlayerRow.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import ShareButton from '../components/ui/ShareButton.jsx';
import CareerTimeline from '../components/football/CareerTimeline.jsx';
import HonourList from '../components/football/HonourList.jsx';
import { SourceNote } from '../components/football/CoverageNote.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import {
  formatSpellRange,
  getAge,
  getCareerEndYear,
  getCareerStartYear,
  getClub,
  getPlayer,
  getPlayerNationality,
  getSharedClubPlayers,
  getTeammateOverlaps,
  hasClubProfile,
  roleLabel,
} from '../lib/football.js';
import styles from '../styles/profile.module.css';

function careerSentence(player) {
  const start = getCareerStartYear(player);
  const end = getCareerEndYear(player);
  const role = roleLabel(player.role).toLowerCase();
  const clubs = player.spells.length;
  const ongoing = player.spells.some((spell) => spell.ongoing);
  const span = start ? `${start}–${ongoing ? 'open-ended' : end || 'date not recorded'}` : 'dates not fully recorded';
  const nationality = getPlayerNationality(player);
  const origin = nationality && nationality !== 'Not recorded' ? ` from ${nationality}` : '';
  return `${player.name} is a ${role}${origin} with ${clubs} documented club ${clubs === 1 ? 'spell' : 'spells'} (${span}). The last club recorded in our source is ${player.lastClubName || 'not recorded'}.`;
}

export default function PlayerPage() {
  const { id } = useParams();
  const player = getPlayer(id);
  if (!player) return <NotFoundPage />;

  const club = player.lastClubId ? getClub(player.lastClubId) : null;
  const overlaps = getTeammateOverlaps(player.id);
  const shared = getSharedClubPlayers(player.id);
  const age = getAge(player);
  const careerStart = getCareerStartYear(player);
  const careerEnd = getCareerEndYear(player);
  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: player.name,
    url: `https://footycompass.com/players/${player.id}`,
    birthDate: player.birthDate || undefined,
    birthPlace: player.birthPlace || undefined,
    nationality: player.nationalities?.map((name) => ({ '@type': 'Country', name })) || undefined,
    jobTitle: 'Association football player',
    description: careerSentence(player),
    sameAs: [player.source.wikidata, player.source.wikipedia].filter(Boolean),
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://footycompass.com/' },
      { '@type': 'ListItem', position: 2, name: 'Explore', item: 'https://footycompass.com/explore' },
      { '@type': 'ListItem', position: 3, name: 'Players', item: 'https://footycompass.com/explore/players' },
      { '@type': 'ListItem', position: 4, name: player.name, item: `https://footycompass.com/players/${player.id}` },
    ],
  };

  return (
    <>
      <Seo
        title={`${player.name} — career, clubs and connections`}
        description={`Explore ${player.name}’s documented football career: ${player.spells.map((s) => s.clubName).slice(0, 5).join(', ')}. Positions, nationality, honours and teammate overlaps from sourced data.`}
        path={`/players/${player.id}`}
        type="profile"
        jsonLd={[personLd, breadcrumbLd]}
      />

      <header className={styles.profileHero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Explore', href: '/explore' }, { label: 'Players', href: '/explore/players' }, { label: player.name }]} />
          <div className={styles.profileHeroGrid}>
            <div className={styles.profileHeroCopy}>
              <div className={styles.profileEyebrowRow}>
                <span className="eyebrow">Player profile</span>
                <Badge tone={player.gender === 'women' ? 'lime' : 'outline'}>{player.gender === 'women' ? 'Women’s game' : 'Men’s game'}</Badge>
              </div>
              <h1 className={styles.profileTitle}>{player.name}</h1>
              <div className={styles.profileMeta}>
                <span>{getPlayerNationality(player)}</span>
                <span className={styles.profileMetaDot} aria-hidden="true" />
                <span>{roleLabel(player.role)}</span>
                {player.birthYear ? <><span className={styles.profileMetaDot} aria-hidden="true" /><span>Born {player.birthYear}{age ? ` · age ${age}` : ''}</span></> : null}
                {player.heightCm ? <><span className={styles.profileMetaDot} aria-hidden="true" /><span>{player.heightCm} cm</span></> : null}
              </div>
              <p className={styles.profileLede}>{careerSentence(player)}</p>
              <div className={styles.profileActions}>
                <Link to={`/connections?player=${player.id}`} className={styles.primaryAction}>Explore connections</Link>
                <ShareButton title={`${player.name} on FootyCompass`} path={`/players/${player.id}`} />
                <Link to="/play/mystery-player" className={styles.secondaryAction}>Play Mystery Player →</Link>
              </div>
            </div>
            <div className={styles.profileHeroMark}>
              <PlayerMark player={player} club={club} size="xl" />
              <div className={styles.profileFacts}>
                <div><span>Last recorded club</span><strong>{player.lastClubName || 'Not recorded'}</strong></div>
                <div><span>Career span</span><strong>{careerStart || '—'} – {player.spells.some((s) => s.ongoing) ? 'open-ended' : careerEnd || '—'}</strong></div>
                <div><span>Documented spells</span><strong>{player.spells.length}</strong></div>
                <div><span>Teammate overlaps</span><strong>{overlaps.length}</strong></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className={styles.profileSection}>
        <div className="container">
          <CareerTimeline player={player} />
        </div>
      </section>

      <section className={styles.profileSection}>
        <div className={`container ${styles.profileColumns}`}>
          <div className={styles.profileMain}>
            <div className={styles.blockHead}>
              <div>
                <span className="eyebrow">Documented connections</span>
                <h2>Who shared the dressing room?</h2>
              </div>
              <span className={styles.blockCount}>{overlaps.length} overlaps</span>
            </div>
            {overlaps.length ? (
              <div className={styles.overlapList}>
                {overlaps.slice(0, 10).map((item) => (
                  <PlayerRow
                    key={`${item.player.id}-${item.clubName}-${item.years}`}
                    player={item.player}
                    showClub={false}
                    aside={`${item.clubName} · ${item.years}`}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No overlapping senior spells in the current data."
                description="That does not mean nobody was ever a teammate. It means we do not have dated spells that overlap at the same club, so we do not claim one."
                action={<Link to="/sources" className={styles.inlineAction}>How we compute connections →</Link>}
              />
            )}
            {overlaps.length > 10 ? <p className={styles.blockNote}>Showing 10 of {overlaps.length}. Use the connection explorer to see the full network.</p> : null}

            <div className={styles.blockHeadSpaced}>
              <div>
                <span className="eyebrow">Same club, different era</span>
                <h2>Shared history, not teammates.</h2>
              </div>
            </div>
            {shared.length ? (
              <ul className={styles.sharedList}>
                {shared.slice(0, 8).map((item) => (
                  <li key={item.player.id}>
                    <Link to={`/players/${item.player.id}`}>{item.player.name}</Link>
                    <span>{item.clubs.slice(0, 3).join(' · ')}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.blockNote}>No other player in the dataset shares a club with {player.name} outside a documented overlap.</p>
            )}
            <p className={styles.blockNote}>A shared club without an overlap is shown separately. We never present it as a dressing-room relationship.</p>
          </div>

          <aside className={styles.profileSide}>
            <div className={styles.sideBlock}>
              <span className="eyebrow">Career clubs</span>
              <ul className={styles.clubList}>
                {player.spells.map((spell) => {
                  const itemClub = getClub(spell.clubId);
                  const linked = itemClub && hasClubProfile(itemClub);
                  return (
                    <li key={`${spell.clubId}-${spell.start}-${spell.end}`}>
                      <ClubMark club={itemClub || { name: spell.clubName }} size={32} />
                      <span className={styles.clubListBody}>
                        {linked ? <Link to={`/clubs/${itemClub.id}`}>{spell.clubName}</Link> : <span>{spell.clubName}</span>}
                        <span>{formatSpellRange(spell)}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className={styles.sideBlock}>
              <span className="eyebrow">Honours & awards</span>
              <h2 className={styles.sideTitle}>Recorded, not estimated.</h2>
              <HonourList honours={player.honours} kind="player" limit={8} />
            </div>

            {player.nationalTeamSpells?.length ? (
              <div className={styles.sideBlock}>
                <span className="eyebrow">National team</span>
                <ul className={styles.nationalList}>
                  {player.nationalTeamSpells.filter((s) => !/under-|olympic/i.test(s.name)).map((spell, index) => (
                    <li key={`${spell.name}-${index}`}>
                      <span>{spell.name.replace(/\s+(?:men's|women's)?\s*national\s+(?:association\s+)?(?:football|soccer)\s+team$/i, '')}</span>
                      <span>{formatSpellRange(spell)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <SourceNote entity={player} extra={<p>{player.description || ''}</p>} />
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
            {player.lastClubId && hasClubProfile(getClub(player.lastClubId)) ? (
              <Link to={`/clubs/${player.lastClubId}`}>Club profile →</Link>
            ) : null}
            <Link to={`/connections?player=${player.id}`}>Connection explorer →</Link>
            <Link to="/explore/players">All players →</Link>
            <Link to="/play/career-guess">Career Guess →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
