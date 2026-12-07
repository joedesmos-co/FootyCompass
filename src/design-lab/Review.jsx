import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import CompassMark from '../components/brand/CompassMark.jsx';
import playerIndex from '../data/experience/playerIndex.json';
import clubIndex from '../data/experience/clubIndex.json';
import { clubGuides } from '../content/articles.js';
import useDesignLabReady from './useDesignLabReady.js';
import styles from './Review.module.css';
import './fonts.css';

const player = playerIndex.players?.['erling-haaland'] || Object.values(playerIndex.players || {})[0];
const club = clubIndex.clubs?.['manchester-city'] || Object.values(clubIndex.clubs || {})[0];
const guide = clubGuides.find((item) => item.clubId === club?.id) || clubGuides.find((item) => item.clubId === 'arsenal') || clubGuides[0];

const GAMES = [
  ['Career Challenge', 'Five progressive career rounds with a scored debrief.', '/play/career-guess/challenge'],
  ['Connection Five', 'Find the player who bridges two careers.', '/design-lab/connections'],
  ['Club Mastery', 'A three-level journey through one club.', '/play/club-mastery'],
  ['Mystery Player', 'Reveal a career clue by clue and name the player.', '/play/mystery-player'],
  ['Daily Challenge', 'Five shared questions, one UTC date.', '/play/daily'],
];

const EXPERIENCES = [
  ['Football Time Machine', 'Twenty-five historical club seasons.', '/design-lab/time-machine'],
  ['Head to Head', 'Compatible career, season and international scopes.', '/design-lab/head-to-head'],
  ['Football Journey', 'A career atlas with chronology and club links.', '/design-lab/journey'],
  ['Football Passport', 'Local discovery milestones without a treadmill.', '/design-lab/passport'],
  ['My Club', 'A personal home end built from the real record.', '/my-club'],
  ['XI Builder', 'A working tactics board and PNG export.', '/tools/xi-builder'],
  ['Clubs', 'Identity, history, squads and supporter guides.', '/explore/clubs'],
];

const DIRECTIONS = [
  {
    id: 'broadcast', label: 'Direction 01', name: 'Football Broadcast', tone: 'broadcast',
    copy: 'Full-bleed photography, a live-desk scoreboard and a studio-game voice. The most immediate and data-forward of the three.',
    links: [['Open Broadcast', '/design-lab/broadcast']],
    swatches: ['#080b0d', '#d7ff3f', '#ff5c35', '#f4f7f1'],
  },
  {
    id: 'collection', label: 'Direction 02', name: 'Football Collection', tone: 'collection',
    copy: 'A football album of real player cards, career stamps and club checklists. Collectible without invented rarity or pack mechanics.',
    links: [['Open Collection', '/design-lab/collection']],
    swatches: ['#f4edda', '#a83f28', '#2b3a2f', '#23271f'],
  },
  {
    id: 'culture', label: 'Direction 03', name: 'Football Culture', tone: 'culture',
    copy: 'Programme paper, terrace photography and an editorial voice. The archive as a publication, with the game and XI builder inside it.',
    links: [['Home', '/design-lab/culture'], ['Player file', '/design-lab/culture/player'], ['Club file', '/design-lab/culture/club'], ['Daily game', '/design-lab/culture/game']],
    swatches: ['#f2e9d7', '#9d2f24', '#b7833f', '#1d1b16'],
  },
];

export default function DesignLabReview() {
  useDesignLabReady();
  return (
    <div className={styles.page}>
      <Seo title="FootyCompass visual review — three directions, one record" description="A consolidated owner-review page for the three isolated FootyCompass visual directions: Broadcast, Collection and Culture." noindex />
      <header className={styles.header}>
        <Link to="/" className={styles.brand}><CompassMark size={28} title={null} /><span>FootyCompass <em>visual review</em></span></Link>
        <div className={styles.headerMeta}><span>Owner review · three isolated directions</span><Link to="/design-lab">All experiments ↗</Link></div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div>
                <span className={styles.eyebrow}>Joga Bonito · visual review · no direction applied</span>
                <h1>Football is not<br /><em>a dashboard.</em></h1>
                <p>Joy, noise, scale and memory. The review now uses the same real record across the three directions — with working links into every game and discovery experience.</p>
                <div className={styles.heroActions}>
                  <a href="#directions">Compare the directions</a>
                  <a href="#games">Play the arcade</a>
                  <a href="#experiences">Open the archive</a>
                </div>
              </div>
              <div className={styles.heroPoster}>
                <img className={styles.heroStadium} src="/images/stadiums/camp-nou-aerial.jpg" alt="Aerial view of Camp Nou" />
                <div className={styles.heroPortrait}><img src="/images/players/erling-haaland.jpg" alt="Erling Haaland" /></div>
                <div className={styles.heroPosterCopy}>
                  <span>Record in focus</span>
                  <strong>{player.name}</strong>
                  <small>{player.nationality} · {player.careerGoals?.toLocaleString('en-GB')} career goals · {player.careerApps?.toLocaleString('en-GB')} appearances</small>
                </div>
                <span className={styles.heroPosterNumber}>09</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.dataStrip}>
          <div className={styles.container}>
            <div><span>Player</span><strong>{player.name}</strong><small>{player.nationality} · {player.role} · {player.careerApps?.toLocaleString('en-GB')} apps · {player.careerGoals?.toLocaleString('en-GB')} goals</small></div>
            <div><span>Club</span><strong>{club.name}</strong><small>{club.stadium} · {club.playerCount} players in coverage</small></div>
            <div><span>Guide</span><strong>{guide?.title}</strong><small>{guide?.readingTime} min read · {guide ? 'original editorial' : 'sourced club file'}</small></div>
          </div>
        </section>

        <section className={styles.directions} id="directions">
          <div className={styles.container}>
            {DIRECTIONS.map((direction) => (
              <article key={direction.id} className={`${styles.card} ${styles[direction.tone]}`}>
                <div className={styles.swatches}>{direction.swatches.map((color) => <span key={color} style={{ background: color }} />)}</div>
                <div className={styles.cardTop}><span>{direction.label}</span><span>{direction.name}</span></div>
                <h2>{direction.name}</h2>
                <p>{direction.copy}</p>
                <div className={styles.sample}>
                  <span className={styles.sampleLabel}>Same record, different voice</span>
                  <strong>{player.name}</strong>
                  <span>{club.name} · {club.leagueName}</span>
                  <p>{guide?.dek}</p>
                </div>
                <div className={styles.links}>{direction.links.map(([label, href]) => <Link key={href} to={href}>{label} →</Link>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.hubSection} id="games">
          <div className={styles.container}>
            <div className={styles.hubHead}><div><span className={styles.eyebrow}>Football arcade</span><h2>Play the whole set.</h2></div><p>Every game is a working experience, not a question-count claim. Sound is optional and progress is local.</p></div>
            <div className={styles.hubGrid}>{GAMES.map(([title, copy, href], index) => <Link key={href} to={href} className={styles.hubCard}><span>{String(index + 1).padStart(2, '0')}</span><strong>{title}</strong><p>{copy}</p><b>Open →</b></Link>)}</div>
          </div>
        </section>

        <section className={styles.hubSection} id="experiences">
          <div className={styles.container}>
            <div className={styles.hubHead}><div><span className={styles.eyebrow}>Discovery</span><h2>Follow the record.</h2></div><p>History, comparison, geography and the personal clubhouse use the same sourced data.</p></div>
            <div className={styles.hubGrid}>{EXPERIENCES.map(([title, copy, href], index) => <Link key={href} to={href} className={styles.hubCard}><span>{String(index + 1).padStart(2, '0')}</span><strong>{title}</strong><p>{copy}</p><b>Open →</b></Link>)}</div>
          </div>
        </section>

        <section className={styles.safeSection} id="commercial-safe">
          <div className={styles.container}>
            <div className={styles.hubHead}><div><span className={styles.eyebrow}>Commercial-safe product</span><h2>The archive without official current-season data.</h2></div><p>1,105 comprehensive players, 177 guides, 423 club-season datasets and all five games remain. Current squads and official overlays do not.</p></div>
            <div className={styles.safeRows}><div><span>Retained</span><strong>Identity · careers · Wikipedia tables · portraits · guides · history · games</strong></div><div><span>Withheld</span><strong>Official current squads · current-season assists/minutes/cards · deep league overlays</strong></div><div><span>Read the audit</span><a href="/sources">Data sources and limitations →</a></div></div>
          </div>
        </section>

        <section className={styles.checklist}>
          <div className={styles.container}>
            <div><span className={styles.eyebrow}>What to compare</span><h2>Judge the product, not the palette.</h2></div>
            <div className={styles.checkGrid}>
              <div><span>01</span><h3>Can you find a player?</h3><p>Search, directory, player file and the path back to a club.</p></div>
              <div><span>02</span><h3>Does the club feel real?</h3><p>Identity, stadium, squad, honours, history and a guide that earns its place.</p></div>
              <div><span>03</span><h3>Would you play again?</h3><p>Game pacing, feedback, replay and a result worth sharing.</p></div>
              <div><span>04</span><h3>Does it hold on mobile?</h3><p>One-hand navigation, readable tables, no horizontal overflow.</p></div>
            </div>
            <div className={styles.reviewLinks}><Link to="/design-lab/broadcast">Open Broadcast →</Link><Link to="/design-lab/collection">Open Collection →</Link><Link to="/design-lab/culture">Open Culture →</Link><Link to="/design-lab/connections">Play Connection Five →</Link></div>
            <p className={styles.note}>Owner acceptance is not claimed. These are isolated reference pages; the live product remains on the current Rebirth direction until a decision is made.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
