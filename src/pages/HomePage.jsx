import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import SearchBar from '../components/ui/SearchBar.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Stat from '../components/ui/Stat.jsx';
import Badge from '../components/ui/Badge.jsx';
import { ButtonLink } from '../components/ui/Button.jsx';
import PlayerMark from '../components/ui/PlayerMark.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import PlayerCard from '../components/football/PlayerCard.jsx';
import ClubCard from '../components/football/ClubCard.jsx';
import Pitch from '../components/football/Pitch.jsx';
import { ConnectionChain } from '../components/football/ConnectionBoard.jsx';
import CompassMark from '../components/brand/CompassMark.jsx';
import { getClub, getDatasetStats, getFeaturedClubs, getFeaturedPlayers, getPlayer, getTeammateOverlaps } from '../lib/football.js';
import { clubGuides, historyFeatures, beginnerGuides } from '../content/articles.js';
import styles from '../styles/home.module.css';

const DOORS = [
  {
    number: '01',
    title: 'Explore',
    copy: 'Search players, clubs, leagues and the connections between them. Every career timeline is built from documented spells.',
    links: [
      { label: 'Players', to: '/explore/players' },
      { label: 'Clubs', to: '/explore/clubs' },
      { label: 'Connections', to: '/connections' },
    ],
    cta: 'Open Explore',
    to: '/explore',
  },
  {
    number: '02',
    title: 'Play',
    copy: 'Four football games with fair grading, visible progress and results you can share without spoiling the answer.',
    links: [
      { label: 'Daily Challenge', to: '/play/daily' },
      { label: 'Career Guess', to: '/play/career-guess' },
      { label: 'Club Mastery', to: '/play/club-mastery' },
    ],
    cta: 'Open Play',
    to: '/play',
  },
  {
    number: '03',
    title: 'Tools',
    copy: 'Build a starting XI or a dream team on a real pitch. Search the player pool, save locally and export a clean image.',
    links: [
      { label: 'Starting XI', to: '/tools/xi-builder' },
      { label: 'Dream Team', to: '/tools/dream-team' },
      { label: 'Formations', to: '/learn/beginners/formations' },
    ],
    cta: 'Open Tools',
    to: '/tools',
  },
  {
    number: '04',
    title: 'Learn',
    copy: 'Substantive club guides, football history and beginner explainers — written for supporters, not search engines.',
    links: [
      { label: 'Club guides', to: '/learn/club-guides' },
      { label: 'History', to: '/learn/history' },
      { label: 'Beginner guides', to: '/learn/beginners' },
    ],
    cta: 'Open Learn',
    to: '/learn',
  },
];

const DREAM_XI = {
  gk: 'manuel-neuer',
  lb: 'paolo-maldini',
  cb1: 'sergio-ramos',
  cb2: 'virgil-van-dijk',
  rb: 'cafu',
  cm1: 'xavi',
  dm: 'zinedine-zidane',
  cm2: 'kevin-de-bruyne',
  lw: 'lionel-messi',
  st: 'ronaldo-nazario',
  rw: 'marta',
};

function buildDreamXi() {
  return Object.fromEntries(Object.entries(DREAM_XI).map(([slot, id]) => [slot, getPlayer(id)]).filter(([, player]) => player));
}

function formatDailyDate() {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date());
}

export default function HomePage() {
  const stats = getDatasetStats();
  const featuredPlayers = getFeaturedPlayers(4);
  const featuredClubs = getFeaturedClubs(4);
  const messi = getPlayer('lionel-messi');
  const overlaps = getTeammateOverlaps('lionel-messi');
  const topOverlap = overlaps.find((item) => item.club?.id === 'barcelona') || overlaps[0];
  const barcelona = getClub('barcelona');
  const dreamXi = buildDreamXi();
  const guide = clubGuides[0];
  const history = historyFeatures[0];
  const beginner = beginnerGuides[0];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'FootyCompass',
      url: 'https://footycompass.com/',
      description: 'A premium, interactive football discovery site. Explore players, clubs, leagues, connections, games and guides.',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://footycompass.com/search?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'FootyCompass',
      url: 'https://footycompass.com/',
      logo: 'https://footycompass.com/brand/icon-512.png',
      description: 'Independent football discovery, built on sourced data and original editorial.',
    },
  ];

  return (
    <>
      <Seo
        title="FootyCompass — Football is bigger than 90 minutes"
        description="Discover football’s players, understand its clubs, challenge your knowledge and explore the connections that make the world’s game. Sourced data, original guides, four games and a starting XI builder."
        path="/"
        jsonLd={jsonLd}
      />

      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <span className="eyebrow">Football discovery · sourced, not scraped</span>
            <h1 className={styles.heroTitle}>
              Football is bigger than <em className={styles.heroEm}>90 minutes.</em>
            </h1>
            <p className={styles.heroLede}>
              Discover its players, understand its clubs, challenge your knowledge and explore the connections that make football the world’s game.
            </p>
            <SearchBar large />
            <div className={styles.heroQuick}>
              <span>Try</span>
              <Link to="/players/lionel-messi">Messi</Link>
              <Link to="/players/marta">Marta</Link>
              <Link to="/clubs/barcelona">Barcelona</Link>
              <Link to="/leagues/premier-league">Premier League</Link>
            </div>
          </div>

          <aside className={styles.heroAside} aria-label="Featured connection">
            <div className={styles.heroCard}>
              <div className={styles.heroCardHead}>
                <span>Connection of the day</span>
                <span>01 / 04</span>
              </div>
              {messi && topOverlap && barcelona ? (
                <>
                  <div className={styles.heroChain}>
                    <Link to={`/players/${messi.id}`} className={styles.heroChainNode}>
                      <PlayerMark player={messi} club={barcelona} size="md" />
                      <span>{messi.name}</span>
                    </Link>
                    <span className={styles.heroChainLine} aria-hidden="true" />
                    <Link to={`/clubs/${barcelona.id}`} className={styles.heroChainNode}>
                      <ClubMark club={barcelona} size={56} />
                      <span>{barcelona.name}</span>
                    </Link>
                    <span className={styles.heroChainLine} aria-hidden="true" />
                    <Link to={`/players/${topOverlap.player.id}`} className={styles.heroChainNode}>
                      <PlayerMark player={topOverlap.player} club={barcelona} size="md" />
                      <span>{topOverlap.player.name}</span>
                    </Link>
                  </div>
                  <h2 className={styles.heroCardTitle}>Two careers, one dressing room.</h2>
                  <p className={styles.heroCardCopy}>
                    {messi.name} and {topOverlap.player.name} have documented spells at {topOverlap.clubName} that overlap from {topOverlap.years}. We compute the overlap from dated career spells — not from a shared badge alone.
                  </p>
                  <div className={styles.heroCardFoot}>
                    <Link to={`/connections?player=${messi.id}`} className={styles.heroCardLink}>Explore the connection →</Link>
                    <Badge tone="outline">Documented overlap</Badge>
                  </div>
                </>
              ) : null}
            </div>
            <div className={styles.heroNote}>
              <CompassMark size={18} title={null} />
              <span>No player photographs. No club crests. Original marks, sourced facts and a visible data trail.</span>
            </div>
          </aside>
        </div>

        <div className={`container ${styles.statStrip}`}>
          <Stat value={stats.players} label="Players" note={`across eras and ${stats.women} women’s players`} />
          <Stat value={stats.clubs} label="Club profiles" note={`${stats.allClubs} clubs in the full career graph`} />
          <Stat value={stats.leagues} label="Leagues" note="men’s top divisions in nine countries" />
          <Stat value={stats.spells} label="Documented spells" note={`retrieved ${stats.sourcedAt}`} />
        </div>
      </section>

      <section className={`section ${styles.doors}`}>
        <div className="container">
          <SectionHeading
            tone="light"
            eyebrow="Four ways in"
            title="One game. Four ways to explore it."
            description="Start with a player, a club, a game or a question. Everything is connected through the same football data foundation."
          />
          <div className={styles.doorGrid}>
            {DOORS.map((door) => (
              <article key={door.number} className={styles.door}>
                <div className={styles.doorTop}>
                  <span className={styles.doorNumber}>{door.number}</span>
                  <h3 className={styles.doorTitle}>{door.title}</h3>
                </div>
                <p className={styles.doorCopy}>{door.copy}</p>
                <ul className={styles.doorLinks}>
                  {door.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
                <Link to={door.to} className={styles.doorCta}>
                  {door.cta} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.dailyBand}>
            <div className={styles.dailyCopy}>
              <span className="eyebrow">Play / daily challenge</span>
              <h2 className={styles.dailyTitle}>Five questions. One shared football date.</h2>
              <p>
                A deterministic challenge built from the same sourced pool as the rest of FootyCompass. It resets at 00:00 UTC, stores your streak on your device, and shares a spoiler-free result.
              </p>
              <div className={styles.dailyActions}>
                <ButtonLink to="/play/daily" size="lg">Play today’s challenge</ButtonLink>
                <Link to="/play" className={styles.textCta}>See all four games →</Link>
              </div>
              <span className={styles.dailyMeta}>No login. No server-side score. Local completion and streaks.</span>
            </div>
            <div className={styles.dailyPanel}>
              <div className={styles.dailyPanelHead}>
                <span>{formatDailyDate()}</span>
                <Badge tone="lime">Daily</Badge>
              </div>
              <ol className={styles.dailyList}>
                {['Career path', 'Club identity', 'Mystery player', 'Honours', 'League knowledge'].map((item, index) => (
                  <li key={item}>
                    <span className={styles.dailyIndex}>{String(index + 1).padStart(2, '0')}</span>
                    <span>{item}</span>
                    <span className={styles.dailyQuestionMark} aria-hidden="true">?</span>
                  </li>
                ))}
              </ol>
              <div className={styles.dailyPanelFoot}>
                <span>60-second briefing</span>
                <span>5 questions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.connectionsSection}`}>
        <div className={`container ${styles.connectionsGrid}`}>
          <div className={styles.connectionsCopy}>
            <SectionHeading
              eyebrow="Explore / connections"
              title="Careers are a network, not a list."
              description="Two players are connected when their documented spells at the same club overlap. A shared badge with no overlap is shown separately — never presented as a dressing-room friendship."
            />
            <p className={styles.connectionsNote}>
              FootyCompass currently computes {stats.spells} dated career spells across {stats.allClubs} clubs. That is enough for real overlaps, honest gaps and a link finder that shows its working.
            </p>
            <ButtonLink to="/connections" variant="ghost">Open the connection explorer</ButtonLink>
          </div>
          <div className={styles.connectionsVisual}>
            {messi && barcelona && topOverlap ? (
              <ConnectionChain player={messi} club={barcelona} teammate={topOverlap.player} />
            ) : null}
            <div className={styles.connectionMetric}>
              <span className={styles.connectionMetricValue}>{overlaps.length}</span>
              <span>documented teammate overlaps for Lionel Messi in the current dataset</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Explore / selected"
            title="Start with a career. End up somewhere unexpected."
            description="Profiles use verified identity data, dated spells, club history and documented overlaps. Where the source is thin, the page says so."
            action="All players"
            actionHref="/explore/players"
          />
          <div className={styles.playerGrid}>
            {featuredPlayers.map((player) => (
              <PlayerCard key={player.id} player={player} variant={player.id === 'lionel-messi' ? 'feature' : 'default'} />
            ))}
            <Link to="/explore/players" className={styles.playerGridCta}>
              <span>All players</span>
              <strong>{stats.players}</strong>
              <span>Search the full roster →</span>
            </Link>
          </div>
          <div className={styles.clubStrip}>
            {featuredClubs.map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
          <div className={styles.exploreActions}>
            <Link to="/explore/clubs" className={styles.textCta}>Browse every club profile →</Link>
            <Link to="/explore/leagues" className={styles.textCta}>Compare the leagues →</Link>
          </div>
        </div>
      </section>

      <section className={`section ${styles.toolsSection}`}>
        <div className={`container ${styles.toolsGrid}`}>
          <div className={styles.toolsCopy}>
            <SectionHeading
              eyebrow="Tools / build"
              title="Pick a formation. Argue about the XI."
              description="A real pitch, seven formations and a searchable player pool. Save your lineup in the browser and export a clean image with FootyCompass branding."
            />
            <ul className={styles.toolList}>
              <li><span>01</span> Position-aware recommendations, no unnecessary restrictions</li>
              <li><span>02</span> Replace, remove and clear players without losing the shape</li>
              <li><span>03</span> Local save and a polished PNG export</li>
              <li><span>04</span> Club legends, nationality squads and custom dream teams</li>
            </ul>
            <div className={styles.toolActions}>
              <ButtonLink to="/tools/xi-builder">Build a Starting XI</ButtonLink>
              <ButtonLink to="/tools/dream-team" variant="ghost">Open Dream Team</ButtonLink>
            </div>
          </div>
          <div className={styles.toolsVisual}>
            <div className={styles.toolsVisualHead}>
              <span>Fantasy XI · 4-3-3</span>
              <span>FootyCompass tool preview</span>
            </div>
            <Pitch formation="4-3-3" players={dreamXi} compact label="Preview of a FootyCompass fantasy XI" />
            <p className={styles.toolsVisualNote}>A fantasy selection, not a positional verdict. Build your own and export it.</p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.learnSection}`}>
        <div className="container">
          <SectionHeading
            eyebrow="Learn / read"
            title="The stories behind the badges."
            description="Original club guides, football history and beginner explainers, connected to the profiles and games."
            action="All guides"
            actionHref="/learn"
          />
          <div className={styles.learnGrid}>
            {[guide, history, beginner].filter(Boolean).map((article, index) => (
              <Link key={article.slug} to={article.href} className={`${styles.learnCard} ${index === 0 ? styles.learnCardFeature : ''}`}>
                <div className={styles.learnCardTop}>
                  <Badge tone={index === 0 ? 'lime' : 'outline'}>{article.category}</Badge>
                  <span>{article.readingTime} min read</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.dek}</p>
                <span className={styles.learnCardCta}>Read the guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`section section--tight ${styles.trustSection}`}>
        <div className="container">
          <div className={styles.trustGrid}>
            <div className={styles.trustIntro}>
              <CompassMark size={30} title={null} />
              <h2>Built to be trusted, not just scraped.</h2>
              <p>FootyCompass is independent. We show the source, the retrieval date and the limits of the data instead of pretending the gaps do not exist.</p>
            </div>
            {[
              ['Sourced', 'Wikidata career statements, with links and revision dates.'],
              ['Honest', 'No invented squads, fees, stats or current-club claims.'],
              ['Original', 'Typographic marks and editorial visuals, not unlicensed photographs or crests.'],
              ['Correctable', 'Every profile has a route to report an error. Corrections are reviewed.'],
            ].map(([title, copy]) => (
              <div key={title} className={styles.trustItem}>
                <h3>{title}</h3>
                <p>{copy}</p>
                <Link to="/sources">Data sources →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
