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
            <span className={styles.eyebrow}>Consolidated comparison · no direction applied</span>
            <h1>Three ways to feel football.<br /><em>One real record.</em></h1>
            <p>Each direction is shown with the same expanded player, club and guide data. Compare hierarchy, typography, density and game language before choosing a direction. None has been applied to the live site.</p>
          </div>
        </section>

        <section className={styles.dataStrip}>
          <div className={styles.container}>
            <div><span>Player</span><strong>{player.name}</strong><small>{player.nationality} · {player.role} · {player.careerApps?.toLocaleString('en-GB')} apps · {player.careerGoals?.toLocaleString('en-GB')} goals</small></div>
            <div><span>Club</span><strong>{club.name}</strong><small>{club.stadium} · {club.playerCount} players in coverage</small></div>
            <div><span>Guide</span><strong>{guide?.title}</strong><small>{guide?.readingTime} min read · {guide ? 'original editorial' : 'sourced club file'}</small></div>
          </div>
        </section>

        <section className={styles.directions}>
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
