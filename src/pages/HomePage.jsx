import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import SearchBar from '../components/ui/SearchBar.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import PlayerPortrait from '../components/ui/PlayerPortrait.jsx';
import { findConnection, getClub, getClubPlayers, getClubProfileClubs, getDatasetStats, getLeagueClubs, getLeaguePlayers, getPlayer, leagues, players } from '../lib/football.js';
import homeSpotlight from '../data/homeSpotlight.json';
import coverage from '../data/coverageSummary.json';
import MyClubCard from '../components/football/MyClubCard.jsx';
import { getFormation } from '../lib/formations.js';
import { getLegendsForClub, getVerifiedSquad } from '../lib/squads.js';
import { getUtcDateKey } from '../lib/games.js';
import { clubGuides, historyFeatures, beginnerGuides } from '../content/articles.js';
import styles from '../styles/home.module.css';

function MiniPitch() {
  const slots = getFormation('4-3-3').slots;
  return (
    <div className={styles.miniPitch} aria-hidden="true">
      <div className={styles.miniPitchLines} />
      {slots.map((slot) => <span key={slot.id} className={styles.miniSlot} style={{ left: `${slot.x}%`, top: `${slot.y}%` }}>{slot.label}</span>)}
    </div>
  );
}

export default function HomePage() {
  const stats = getDatasetStats();
  const messi = getPlayer('lionel-messi');
  const messiLeague = homeSpotlight['lionel-messi'];
  const haalandLeague = homeSpotlight['erling-haaland'];
  const kdbSeason = homeSpotlight['kevin-de-bruyne'];
  const barcelona = getClub('barcelona');
  const barcelonaPlayers = barcelona ? getClubPlayers(barcelona).length : 0;
  const guide = clubGuides.find((item) => item.clubId === 'barcelona') || clubGuides[0];
  const history = historyFeatures[0];
  const beginner = beginnerGuides[0];
  const highlights = [guide, history, beginner].filter(Boolean);
  const goalsPerMatch = messiLeague?.apps ? (messiLeague.goals / messiLeague.apps).toFixed(2) : '—';
  const decorated = [...players]
    .map((player) => ({ player, total: (player.honours || []).reduce((sum, honour) => sum + (honour.count || 1), 0) }))
    .sort((a, b) => b.total - a.total || a.player.name.localeCompare(b.player.name))[0];
  const longest = [...players]
    .map((player) => {
      const senior = (player.spells || []).filter((spell) => spell.start && !spell.likelyYouth && (!player.birthYear || Number(spell.start.slice(0, 4)) >= player.birthYear + 15));
      if (!senior.length) return null;
      const first = Number(senior[0].start.slice(0, 4));
      const open = senior.some((spell) => spell.ongoing);
      const last = open ? new Date().getFullYear() : Math.max(...senior.map((spell) => Number((spell.end || spell.start || '').slice(0, 4)) || first));
      return { player, first, last, span: last - first, firstClub: senior[0].clubName, open };
    })
    .filter(Boolean)
    .sort((a, b) => b.span - a.span || a.player.name.localeCompare(b.player.name))[0];
  const deepestClub = [...getClubProfileClubs()].sort((a, b) => (b.playerCount || 0) - (a.playerCount || 0) || a.name.localeCompare(b.name))[0];
  const dailyKey = getUtcDateKey();
  const dailySeed = [...dailyKey].reduce((total, char) => total + char.charCodeAt(0), 0);
  const dailyPool = [
    'erling-haaland', 'lamine-yamal', 'marta', 'bukayo-saka', 'jude-bellingham',
    'aitana-bonmati', 'kylian-mbappe', 'mohamed-salah', 'sam-kerr', 'pedri',
    'vinicius-junior', 'william-saliba', 'david-raya', 'harry-kane',
  ].map(getPlayer).filter((player) => player && player.spells?.length >= 2);
  const dailyPlayer = dailyPool.length ? dailyPool[dailySeed % dailyPool.length] : null;
  const connectionPairs = [
    ['lionel-messi', 'cristiano-ronaldo'],
    ['lionel-messi', 'erling-haaland'],
    ['lionel-messi', 'mohamed-salah'],
    ['lamine-yamal', 'kylian-mbappe'],
    ['bukayo-saka', 'jude-bellingham'],
    ['marta', 'sam-kerr'],
  ];
  const dailyConnection = connectionPairs
    .map((_, offset) => connectionPairs[(dailySeed + offset) % connectionPairs.length])
    .map(([a, b]) => findConnection(a, b))
    .find((result) => result?.type === 'two-step') || null;
  const squadClubs = getClubProfileClubs().filter((club) => getVerifiedSquad(club.id));
  const dailyClub = squadClubs.length ? squadClubs[dailySeed % squadClubs.length] : null;
  const dailyLegends = dailyClub ? getLegendsForClub(dailyClub.id).slice(0, 1) : [];
  const leagueAtlas = ['premier-league', 'la-liga', 'bundesliga', 'ligue-1', 'serie-a', 'mls']
    .map((id) => {
      const league = leagues.find((item) => item.id === id);
      if (!league) return null;
      const leagueClubs = getLeagueClubs(league);
      return {
        id: league.id,
        name: league.name,
        country: league.country,
        clubs: leagueClubs.length,
        squads: leagueClubs.filter((club) => getVerifiedSquad(club.id)).length,
        players: getLeaguePlayers(league).length,
      };
    })
    .filter(Boolean);
  const paths = [
    { label: 'Players', to: '/explore/players', meta: `${stats.players} careers`, copy: 'Browse sourced careers, clubs and positions.' },
    { label: 'Clubs', to: '/explore/clubs', meta: `${stats.clubs} profiles`, copy: 'Identity, grounds, honours and the players in coverage.' },
    { label: 'Leagues', to: '/explore/leagues', meta: `${stats.leagues} competitions`, copy: 'Clubs, players and recorded title history.' },
    { label: 'Games', to: '/play', meta: '4 games', copy: 'Daily questions, career guessing and club mastery.' },
    { label: 'Tools', to: '/tools', meta: '2 builders', copy: 'Build a starting XI or a dream team on a real pitch.' },
    { label: 'Learn', to: '/learn', meta: `${clubGuides.length + historyFeatures.length + beginnerGuides.length} guides`, copy: 'Club stories, football history and beginner explainers.' },
  ];

  return (
    <>
      <Seo
        title="FootyCompass — football, properly recorded"
        description="Explore sourced football player careers, clubs, leagues, games, tactics tools and original guides. Real records, clear coverage and no invented statistics."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'FootyCompass',
          url: 'https://footycompass.com/',
          potentialAction: { '@type': 'SearchAction', target: 'https://footycompass.com/search?q={search_term_string}', 'query-input': 'required name=search_term_string' },
        }}
      />

      <section className={styles.cover}>
        <div className={styles.coverBackdrop} aria-hidden="true">
          <img src="/images/stadiums/inter-miami.jpg" alt="" />
        </div>
        <div className={`container ${styles.coverGrid}`}>
          <div className={styles.coverCopy}>
            <div className={styles.coverKicker}><span>Cover story</span><span>{messiLeague?.competition || 'Career record'}</span></div>
            <h1>{messi?.name?.split(' ').slice(-1)[0] || 'Messi'},<br /><em>{messiLeague?.apps ?? '—'} and {messiLeague?.goals ?? '—'}.</em></h1>
            <p className={styles.coverDeck}>{messiLeague?.competition || 'The career'} on its own scope. The career file keeps league, cup, continental and international records separate — no blended totals, no missing values turned into zero.</p>
            <SearchBar large placeholder="Search players, clubs or guides" />
            <div className={styles.coverActions}>
              <Link to="/players/lionel-messi" className={styles.coverPrimary}>Read the Messi file →</Link>
              <Link to="/play/daily" className={styles.coverSecondary}>Play today’s challenge →</Link>
            </div>
            <div className={styles.coverLines}>
              <div><strong>{coverage.players}</strong><span>player files</span></div>
              <div><strong>{coverage.officialOverlays}</strong><span>official stat overlays</span></div>
              <div><strong>{coverage.clubsWithSquads}</strong><span>verified squads</span></div>
            </div>
          </div>

          <aside className={styles.coverCard} aria-label="Featured player">
            <div className={styles.coverCardTop}><span>Inter Miami CF</span><span>2026</span></div>
            <div className={styles.coverPortrait}>
              <img src="/images/players/lionel-messi.jpg" alt="Lionel Messi" />
              <div className={styles.coverPortraitShade} />
              <span className={styles.coverRank} aria-hidden="true">10</span>
              <div className={styles.coverPortraitName}><strong>{messi?.name || 'Lionel Messi'}</strong><span>Forward · Argentina</span></div>
            </div>
            <div className={styles.coverStatRow}>
              <div><strong>{messiLeague?.apps ?? '—'}</strong><span>Apps</span></div>
              <div><strong>{messiLeague?.goals ?? '—'}</strong><span>Goals</span></div>
              <div><strong>{messiLeague?.assists ?? '—'}</strong><span>Assists</span></div>
              <div><strong>{goalsPerMatch}</strong><span>Goals / match</span></div>
            </div>
            <div className={styles.coverScope}><span>Scope</span><strong>{messiLeague?.competition || 'Career record'}</strong><span>{messiLeague?.source?.name || 'Source not recorded'} · retrieved {messiLeague?.source?.retrievedAt || 'date not recorded'}</span></div>
            <span className={styles.coverCredit}>Portrait from Argentina duty · Hossein Zohrevand / CC BY 4.0</span>
          </aside>
        </div>
        <div className={`container ${styles.coverTicker}`} aria-label="Football records">
          <span className={styles.tickerLabel}>On the record</span>
          <p><b>Messi</b> {messiLeague?.apps} / {messiLeague?.goals} / {messiLeague?.assists} <small>2026 MLS</small></p>
          {haalandLeague ? <p><b>Haaland</b> {haalandLeague.apps} / {haalandLeague.goals} / {haalandLeague.assists} <small>2026–27 PL</small></p> : null}
          {kdbSeason ? <p><b>De Bruyne</b> {kdbSeason.goals} goals · {kdbSeason.assists} assists <small>2019–20 PL</small></p> : null}
          <Link to="/explore/players">Open the register →</Link>
          <span className={styles.tickerCredit}>Stadium: Chase Stadium · elisfkc2 / CC BY-SA 2.0</span>
        </div>
      </section>

      <section className={styles.myClubSection}>
        <div className="container">
          <MyClubCard />
        </div>
      </section>

      <section className={styles.dailySection}>
        <div className="container">
          <div className={styles.sectionIntro}>
            <div><span className="eyebrow">Today at FootyCompass</span><h2>Three things worth following.</h2></div>
            <p>A daily player, a real connection and a club with a verified squad. Every entry opens into the sourced record.</p>
          </div>
          <div className={styles.dailyGrid}>
            {dailyPlayer ? (
              <Link to={`/players/${dailyPlayer.id}`} className={styles.dailyPlayer}>
                <div className={styles.dailyPortrait}><PlayerPortrait player={dailyPlayer} size="profile" /></div>
                <div className={styles.dailyCopy}>
                  <span className={styles.dailyLabel}>Player to follow</span>
                  <h3>{dailyPlayer.name}</h3>
                  <p>{dailyPlayer.nationality} · {dailyPlayer.role} · {dailyPlayer.spells.length} documented clubs</p>
                  <div className={styles.dailyPath}>{dailyPlayer.spells.slice(-4).map((spell) => <span key={`${spell.clubId}-${spell.start}`}>{spell.clubName}</span>)}</div>
                  <strong>Open the career file →</strong>
                </div>
              </Link>
            ) : null}
            {dailyConnection ? (
              <Link to={`/connections?player=${dailyConnection.a.id}`} className={styles.dailyConnection}>
                <span className={styles.dailyLabel}>Connection to trace</span>
                <div className={styles.connectionNames}><strong>{dailyConnection.a.name}</strong><span>↔</span><strong>{dailyConnection.b.name}</strong></div>
                <p>Linked through <b>{dailyConnection.via.name}</b> via {dailyConnection.aClub} and {dailyConnection.bClub}.</p>
                <span className={styles.connectionFoot}>Trace the network →</span>
              </Link>
            ) : null}
            {dailyClub ? (
              <Link to={`/clubs/${dailyClub.id}`} className={styles.dailyClub}>
                <div className={styles.dailyClubTop}><ClubMark club={dailyClub} size={56} /><span className={styles.dailyLabel}>Club to explore</span></div>
                <h3>{dailyClub.name}</h3>
                <p>{getVerifiedSquad(dailyClub.id)?.players.length || 0} verified current players · {dailyClub.playerCount} in career coverage</p>
                {dailyLegends[0]?.player ? <div className={styles.dailyLegend}><span>Legend file</span><strong>{dailyLegends[0].player.name}</strong></div> : null}
                <strong>Open the clubhouse →</strong>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className={styles.atlasSection}>
        <div className="container">
          <div className={styles.atlasHead}><div><span className="eyebrow">Football atlas</span><h2>Where the coverage actually is.</h2></div><Link to="/explore/leagues" className={styles.plainLink}>All leagues →</Link></div>
          <div className={styles.atlasGrid}>
            {leagueAtlas.map((league) => (
              <Link key={league.id} to={`/leagues/${league.id}`} className={styles.atlasCard}>
                <span className={styles.atlasCountry}>{league.country || 'International'}</span>
                <strong>{league.name}</strong>
                <div className={styles.atlasMeta}><span>{league.clubs} clubs</span><span>{league.squads} verified squads</span><span>{league.players} players</span></div>
                <div className={styles.atlasBar} aria-hidden="true"><span style={{ width: `${league.clubs ? Math.round((league.squads / league.clubs) * 100) : 0}%` }} /></div>
                <small>{league.clubs ? Math.round((league.squads / league.clubs) * 100) : 0}% of clubs with a dated squad</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.recordSection}>
        <div className="container">
          <div className={styles.sectionIntro}>
            <div><span className="eyebrow">Record book</span><h2>The record book.</h2></div>
            <p>Three placed to begin: the most decorated record in coverage, the longest documented career and the deepest club register.</p>
          </div>
          <div className={styles.recordGrid}>
            {decorated ? (
              <Link to={`/players/${decorated.player.id}`} className={styles.recordCard}>
                <span className={styles.recordNumber}>01</span>
                <span className={styles.recordLabel}>Most decorated in coverage</span>
                <strong>{decorated.player.name}</strong>
                <p>{decorated.total} recorded honour{decorated.total === 1 ? '' : 's'} in the dataset. Counts are the source’s own rows, not a claim to a complete medal cabinet.</p>
                <span className={styles.recordLink}>Open profile →</span>
              </Link>
            ) : null}
            {longest ? (
              <Link to={`/players/${longest.player.id}`} className={styles.recordCard}>
                <span className={styles.recordNumber}>02</span>
                <span className={styles.recordLabel}>Longest dated career</span>
                <strong>{longest.player.name}</strong>
                <p>{longest.first}–{longest.open ? 'present' : longest.last}. {longest.span} recorded years across a senior career that starts with {longest.firstClub}.</p>
                <span className={styles.recordLink}>Read the career →</span>
              </Link>
            ) : null}
            {deepestClub ? (
              <Link to={`/clubs/${deepestClub.id}`} className={styles.recordCard}>
                <span className={styles.recordNumber}>03</span>
                <span className={styles.recordLabel}>Deepest club register</span>
                <strong>{deepestClub.name}</strong>
                <p>{deepestClub.playerCount} players in FootyCompass coverage. A deep register is not the same as a complete squad history.</p>
                <span className={styles.recordLink}>Explore the club →</span>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className={`section ${styles.pathSection}`}>
        <div className="container">
          <div className={styles.sectionIntro}>
            <div><span className="eyebrow">Explore</span><h2>Six ways into the game.</h2></div>
            <p>Direct routes to the people, clubs, competitions and tools. No detours through a connection graph.</p>
          </div>
          <div className={styles.pathList}>
            {paths.map((item, index) => (
              <Link key={item.label} to={item.to} className={styles.pathRow}>
                <span className={styles.pathNumber}>{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.pathName}>{item.label}</span>
                <span className={styles.pathMeta}>{item.meta}</span>
                <span className={styles.pathCopy}>{item.copy}</span>
                <span className={styles.pathArrow} aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.clubFeatureSection}>
        <div className={`container ${styles.clubFeature}`}>
          <div className={styles.clubFeatureImage}>
            <img src="/images/stadiums/camp-nou-aerial.jpg" alt="Aerial view of Camp Nou" loading="lazy" decoding="async" />
            <span>Camp Nou · Oh-Barcelona.com / CC BY 2.0</span>
          </div>
          <div className={styles.clubFeatureCopy}>
            <span className="eyebrow">Club profile</span>
            <div className={styles.clubTitleRow}><ClubMark club={barcelona} size={52} /><h2>Barcelona</h2></div>
            <p>{guide?.dek || 'Catalan identity, La Masia and a possession game that changed how the world watches football.'}</p>
            <dl className={styles.clubFacts}>
              <div><dt>League</dt><dd>La Liga</dd></div>
              <div><dt>Ground</dt><dd>Camp Nou</dd></div>
              <div><dt>Players in coverage</dt><dd>{barcelonaPlayers}</dd></div>
              <div><dt>Recorded honours</dt><dd>{barcelona?.honours?.length || 0} competitions</dd></div>
            </dl>
            <Link to="/clubs/barcelona" className={styles.darkLink}>Read the club profile →</Link>
          </div>
        </div>
      </section>

      <section className={styles.gameSection}>
        <div className={`container ${styles.gameGrid}`}>
          <div>
            <span className="eyebrow">Games</span>
            <h2>Five questions. One shared date.</h2>
            <p>The Daily Challenge uses the same sourced records as the archive. Five questions, immediate feedback and a result you can share without spoiling it.</p>
            <div className={styles.gameActions}><Link to="/play/daily" className={styles.primaryButton}>Play today’s challenge</Link><Link to="/play" className={styles.plainLink}>All four games →</Link></div>
          </div>
          <div className={styles.gameCard}>
            <div className={styles.gameCardTop}><span>Daily Challenge</span><span>05 questions</span></div>
            <ol>
              {['Career path', 'Club history', 'Nationality', 'League knowledge', 'Birth year'].map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}<i aria-hidden="true">·</i></li>)}
            </ol>
            <div className={styles.gameCardFoot}><span>UTC daily</span><span>Local score</span></div>
          </div>
        </div>
      </section>

      <section className={styles.toolsSection}>
        <div className={`container ${styles.toolsGrid}`}>
          <div className={styles.toolsCopy}>
            <span className="eyebrow">Tools</span>
            <h2>Build the XI. Make the argument.</h2>
            <p>A real tactics board with seven formations, the full player register and a clean PNG export. Save your lineup locally and come back to it.</p>
            <div className={styles.gameActions}><Link to="/tools/xi-builder" className={styles.primaryButton}>Open the XI builder</Link><Link to="/tools/dream-team" className={styles.plainLink}>Dream Team →</Link></div>
          </div>
          <div className={styles.toolsPreview}>
            <div className={styles.toolsPreviewTop}><span>4–3–3</span><span>Starting XI</span></div>
            <MiniPitch />
            <div className={styles.toolsPreviewFoot}><span>{stats.players} players available</span><span>Local save · PNG export</span></div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.learnSection}`}>
        <div className="container">
          <div className={styles.sectionIntro}>
            <div><span className="eyebrow">Learn</span><h2>Football, with context.</h2></div>
            <Link to="/learn" className={styles.plainLink}>All guides →</Link>
          </div>
          <div className={styles.learnGrid}>
            {highlights.map((article) => (
              <Link key={article.slug} to={article.href} className={styles.learnCard}>
                <span className={styles.learnMeta}>{article.category} · {article.readingTime} min</span>
                <h3>{article.title}</h3>
                <p>{article.dek}</p>
                <span className={styles.learnArrow} aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.trustSection}>
        <div className={`container ${styles.trustGrid}`}>
          <div><span className="eyebrow">Trust</span><h2>Built on records, not assumptions.</h2></div>
          <div className={styles.trustItems}>
            <div><strong>Sourced</strong><p>Identity and career spells come from the FootyCompass dataset, built from Wikidata.</p><Link to="/sources">Data sources →</Link></div>
            <div><strong>Honest</strong><p>Season statistics are shown only where a validated source exists. Unavailable numbers stay unavailable.</p><Link to="/sources">Coverage notes →</Link></div>
            <div><strong>Correctable</strong><p>Every profile has a corrections route. We show the date and limits of the snapshot.</p><Link to="/contact">Corrections →</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
