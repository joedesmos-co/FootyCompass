import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import SearchBar from '../components/ui/SearchBar.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import PlayerMark from '../components/ui/PlayerMark.jsx';
import MyClubHomeCard from '../components/football/MyClubHomeCard.jsx';
import home from '../data/homePageData.json';
import { getFormation } from '../lib/formations.js';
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
  const stats = home.stats;
  const coverage = home.coverage;
  const messi = home.messi;
  const messiLeague = home.messiLeague;
  const haalandLeague = home.haalandLeague;
  const kdbSeason = home.kdbSeason;
  const barcelona = home.barcelona;
  const barcelonaPlayers = barcelona?.playerCount || 0;
  const guide = barcelona?.guide || null;
  const highlights = home.highlights;
  const goalsPerMatch = messiLeague?.apps ? (messiLeague.goals / messiLeague.apps).toFixed(2) : '—';
  const decorated = home.decorated;
  const longest = home.longest;
  const deepestClub = home.deepestClub;
  const dailyKey = new Date().toISOString().slice(0, 10);
  const dailySeed = [...dailyKey].reduce((total, char) => total + char.charCodeAt(0), 0);
  const dailyPlayer = home.dailyPlayers.length ? home.dailyPlayers[dailySeed % home.dailyPlayers.length] : null;
  const dailyConnection = home.dailyConnections.length ? home.dailyConnections[dailySeed % home.dailyConnections.length] : null;
  const dailyClub = home.dailyClubs.length ? home.dailyClubs[dailySeed % home.dailyClubs.length] : null;
  const dailySeason = home.featuredSeasons?.length ? home.featuredSeasons[dailySeed % home.featuredSeasons.length] : null;
  const leagueAtlas = home.leagueAtlas;
  const paths = [
    { label: 'Players', to: '/explore/players', meta: `${stats.players} careers`, copy: 'Browse sourced careers, clubs and positions.' },
    { label: 'Clubs', to: '/explore/clubs', meta: `${stats.clubs} profiles`, copy: 'Identity, grounds, honours and the players in coverage.' },
    { label: 'Leagues', to: '/explore/leagues', meta: `${stats.leagues} competitions`, copy: 'Clubs, players and recorded title history.' },
    { label: 'Games', to: '/play', meta: '4 games', copy: 'Daily questions, career guessing and club mastery.' },
    { label: 'Tools', to: '/tools', meta: '2 builders', copy: 'Build a starting XI or a dream team on a real pitch.' },
    { label: 'Learn', to: '/learn', meta: `${home.guideCount + home.historyCount + home.beginnerCount} guides`, copy: 'Club stories, football history and beginner explainers.' },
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
        <div className={styles.coverBackdrop} aria-hidden="true" />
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
              <div><strong>{stats.clubs}</strong><span>club profiles</span></div>
              <div><strong>{stats.leagues}</strong><span>leagues</span></div>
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
          <p><b>Messi</b> {messiLeague?.apps} / {messiLeague?.goals} / {messiLeague?.assists} <small>{messiLeague?.season} {messiLeague?.competition || 'scope not recorded'}</small></p>
          {haalandLeague ? <p><b>Haaland</b> {haalandLeague.apps} / {haalandLeague.goals} / {haalandLeague.assists} <small>2026–27 PL</small></p> : null}
          {kdbSeason ? <p><b>De Bruyne</b> {kdbSeason.goals} goals · {kdbSeason.assists} assists <small>2019–20 PL</small></p> : null}
          <Link to="/explore/players">Open the register →</Link>
        </div>
      </section>

      <section className={styles.flairSection} aria-labelledby="flair-entry-heading">
        <div className={`container ${styles.flairBand}`}>
          <div className={styles.flairCopy}>
            <span className={styles.flairKicker}>New · FootyCompass Flair</span>
            <h2 id="flair-entry-heading">Football,<br /><em>played loud.</em></h2>
            <p>A second, bolder way into the archive: every career, every club file, historical seasons, five games and an XI board. Same sourced record. No account, no invented ratings.</p>
            <div className={styles.flairActions}>
              <Link to="/design-lab/flair" className={styles.flairPrimary}>Enter Flair →</Link>
              <Link to="/design-lab/flair/arcade" className={styles.flairSecondary}>Play the arcade</Link>
            </div>
          </div>
          <div className={styles.flairLinks}>
            <Link to="/design-lab/flair/players" className={styles.flairLink}>
              <span>01</span><strong>Player Atlas</strong><small>{stats.players} sourced careers, portraits and club paths</small><b>Open →</b>
            </Link>
            <Link to="/design-lab/flair/clubs" className={styles.flairLink}>
              <span>02</span><strong>Club Files</strong><small>Every routable club, its legends, seasons and colours</small><b>Open →</b>
            </Link>
            <Link to="/design-lab/flair/career" className={styles.flairLink}>
              <span>03</span><strong>Career Challenge</strong><small>Five progressive careers. Read the path, name the player.</small><b>Play →</b>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.myClubSection}>
        <div className="container">
          <MyClubHomeCard clubs={home.myClubs} />
        </div>
      </section>

      <section className={styles.dailySection}>
        <div className="container">
          <div className={styles.sectionIntro}>
            <div><span className="eyebrow">Today at FootyCompass</span><h2>Three things worth following.</h2></div>
            <p>A daily player, a real connection and a club with a deep record. Every entry opens into the sourced record — no news, transfers or invented results.</p>
          </div>
          <div className={styles.dailyGrid}>
            {dailyPlayer ? (
              <Link to={`/players/${dailyPlayer.id}`} className={styles.dailyPlayer}>
                <div className={styles.dailyPortrait}>{dailyPlayer.portrait ? <img src={dailyPlayer.portrait.file} alt={`${dailyPlayer.name} portrait`} loading="lazy" decoding="async" width="220" height="260" /> : <PlayerMark player={dailyPlayer} size="lg" />}</div>
                <div className={styles.dailyCopy}>
                  <span className={styles.dailyLabel}>Player to follow</span>
                  <h3>{dailyPlayer.name}</h3>
                  <p>{dailyPlayer.nationality} · {dailyPlayer.role} · {dailyPlayer.spells.length} documented clubs</p>
                  <div className={styles.dailyPath}>{dailyPlayer.spells.map((spell) => <span key={`${spell.clubName}-${spell.start}`}>{spell.clubName}</span>)}</div>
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
                {dailyClub.stadiumPhoto ? <img className={styles.dailyClubPhoto} src={dailyClub.stadiumPhoto} alt={`${dailyClub.name} stadium`} loading="lazy" decoding="async" /> : null}
                <div className={styles.dailyClubTop}><ClubMark club={dailyClub} size={56} /><span className={styles.dailyLabel}>Club to explore</span></div>
                <h3>{dailyClub.name}</h3>
                <p>{dailyClub.playerCount} career links · {dailyClub.honoursCount} recorded honour competitions</p>
                {dailyClub.legendName ? <div className={styles.dailyLegend}><span>Legend file</span><strong>{dailyClub.legendName}</strong></div> : null}
                <strong>Open the clubhouse →</strong>
              </Link>
            ) : null}
          </div>
          {dailySeason ? (
            <Link to={`/clubs/${dailySeason.clubId}?tab=history`} className={styles.dailySeason}>
              <div className={styles.dailySeasonMeta}><span className={styles.dailyLabel}>Season to revisit</span><b>{dailySeason.clubName} · {dailySeason.season}</b></div>
              <div className={styles.dailySeasonCopy}><h3>{dailySeason.title}</h3><p>{dailySeason.summary}</p><small>{dailySeason.achievement} · {dailySeason.manager}{dailySeason.keyPlayers?.length ? ` · ${dailySeason.keyPlayers.join(', ')}` : ''}</small></div>
              <span className={styles.dailySeasonLink}>Open the club history →</span>
            </Link>
          ) : null}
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
                <div className={styles.atlasMeta}><span>{league.clubs} clubs</span>{league.seasonClubs ? <span>{league.seasonClubs} season records</span> : null}<span>{league.players} players</span></div>
                {league.seasonClubs ? <><div className={styles.atlasBar} aria-hidden="true"><span style={{ width: `${league.clubs ? Math.round((league.seasonClubs / league.clubs) * 100) : 0}%` }} /></div><small>{league.clubs ? Math.round((league.seasonClubs / league.clubs) * 100) : 0}% of clubs with a recorded league season</small></> : <small>Season records are not yet in coverage for this league.</small>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.recordSection}>
        <div className="container">
          <div className={styles.sectionIntro}>
            <div><span className="eyebrow">Record book</span><h2>The record book.</h2></div>
            <p>Three records from different dimensions: team titles in winning-squad rows, the longest documented career and the deepest club register.</p>
          </div>
          <div className={styles.recordGrid}>
            {decorated ? (
              <Link to={`/players/${decorated.id}`} className={styles.recordCard}>
                <span className={styles.recordNumber}>01</span>
                <span className={styles.recordLabel}>Most recorded team titles</span>
                <strong>{decorated.name}</strong>
                <p>{decorated.teamTitles} team title{decorated.teamTitles === 1 ? '' : 's'} in winning-squad rows and {decorated.individualAwards} individual award{decorated.individualAwards === 1 ? '' : 's'}. Individual awards are not added to the team total.</p>
                <span className={styles.recordLink}>Open profile →</span>
              </Link>
            ) : null}
            {longest ? (
              <Link to={`/players/${longest.id}`} className={styles.recordCard}>
                <span className={styles.recordNumber}>02</span>
                <span className={styles.recordLabel}>Longest dated career</span>
                <strong>{longest.name}</strong>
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
              <div><dt>Recorded honours</dt><dd>{barcelona?.honours || 0} competitions</dd></div>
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
            <div><strong>Sourced</strong><p>Identity and career spells come from the FootyCompass archive, built from Wikidata.</p><Link to="/sources">Data sources →</Link></div>
            <div><strong>Honest</strong><p>Season statistics are shown only where a validated source exists. Unavailable numbers stay unavailable.</p><Link to="/sources">Coverage notes →</Link></div>
            <div><strong>Correctable</strong><p>Every profile has a corrections route. We show the date and limits of the snapshot.</p><Link to="/contact">Corrections →</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
