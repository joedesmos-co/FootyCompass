import { Link, useNavigate } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import ClubMark from '../../components/ui/ClubMark.jsx';
import { clubGuides, historyFeatures, beginnerGuides } from '../../content/articles.js';
import { barcelona, laLigaLeaders, messiStats } from '../demoData.js';
import Frame from './Frame.jsx';
import styles from './styles.module.css';

const GAMES = [
  ['01', 'Daily Challenge', 'Five questions · one UTC date', '/play/daily'],
  ['02', 'Career Guess', 'Name the player from the path', '/play/career-guess'],
  ['03', 'Mystery Player', 'Clues that earn their place', '/play/mystery-player'],
  ['04', 'Club Mastery', 'Club knowledge, graded', '/play/club-mastery'],
];

const GUIDES = [clubGuides[1], historyFeatures[0], beginnerGuides[0]];

export default function NightHome() {
  const navigate = useNavigate();
  return (
    <Frame active="home">
      <Seo title="Night Match — a premium football concept" description="A photo-led, high-density football homepage concept with real player statistics, clubs, games and guides." noindex />
      <section className={styles.hero}>
        <img className={styles.heroImage} src="/design-lab/camp-nou-interior.jpg" alt="Camp Nou before a Barcelona match" />
        <div className={styles.heroShade} />
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <span className={styles.kicker}>The football record · 142 players · 41 clubs</span>
            <h1>Football,<br /><em>in full.</em></h1>
            <p>Careers, clubs, competitions, games and tools — a complete football product for people who want more than a scoreline.</p>
            <form className={styles.heroSearch} onSubmit={(event) => { event.preventDefault(); const value = new FormData(event.currentTarget).get('q')?.toString().trim(); navigate(value ? `/search?q=${encodeURIComponent(value)}` : '/search'); }}>
              <input name="q" placeholder="Search a player, club or league" aria-label="Search FootyCompass" />
              <button type="submit">Explore →</button>
            </form>
            <div className={styles.heroLinks}><Link to="/play/daily">Today’s challenge</Link><Link to="/design-lab/night/player">Messi profile</Link><Link to="/design-lab/night/club">Barcelona</Link></div>
          </div>
          <aside className={styles.playerSpotlight}>
            <img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi" />
            <div className={styles.spotlightContent}>
              <span>Featured profile</span>
              <h2>Lionel Messi</h2>
              <p>Argentina · Inter Miami · Forward</p>
              <div className={styles.spotlightNumbers}>
                <div><strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong><span>apps</span></div>
                <div><strong>{messiStats.totals.career.goals.toLocaleString('en-GB')}</strong><span>goals</span></div>
                <div><strong>8</strong><span>Ballon d’Or</span></div>
              </div>
              <Link to="/design-lab/night/player">Open the record →</Link>
            </div>
          </aside>
        </div>
        <div className={`${styles.container} ${styles.heroStats}`}>
          <div><strong>142</strong><span>Players</span></div>
          <div><strong>41</strong><span>Club profiles</span></div>
          <div><strong>9</strong><span>Leagues</span></div>
          <div><strong>715</strong><span>Dated spells</span></div>
          <span>Snapshot 29.11.26</span>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.container} ${styles.sectionHead}`}>
          <div><span className={styles.kicker}>Explore</span><h2>Three ways into the game.</h2></div>
          <Link to="/explore">Open Explore →</Link>
        </div>
        <div className={`${styles.container} ${styles.exploreGrid}`}>
          <Link to="/design-lab/night/player" className={styles.explorePlayer}>
            <img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi" />
            <div><span>Player</span><h3>Lionel Messi</h3><p>Career record, honours and the path through the game.</p><strong>Open profile →</strong></div>
          </Link>
          <Link to="/design-lab/night/club" className={styles.exploreClub}>
            <img src="/design-lab/camp-nou-aerial.jpg" alt="Camp Nou" />
            <div><ClubMark club={barcelona} size={42} /><h3>Barcelona</h3><p>29 La Liga titles recorded · 31 players in coverage.</p><strong>Open club →</strong></div>
          </Link>
          <Link to="/explore/leagues" className={styles.exploreLeague}>
            <span className={styles.leagueCode}>LL</span>
            <span>League</span>
            <h3>La Liga</h3>
            <p>Club coverage, title history and competition context.</p>
            <strong>Open leagues →</strong>
          </Link>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={`${styles.container} ${styles.split}`}>
          <div>
            <div className={styles.sectionHeadCompact}><div><span className={styles.kicker}>Recorded history</span><h2>La Liga title leaders</h2></div><Link to="/explore/leagues">All leagues →</Link></div>
            <div className={styles.titleTable}>
              {laLigaLeaders.map((leader, index) => (
                <div key={leader.clubId} className={styles.titleRow}><span>{String(index + 1).padStart(2, '0')}</span><span>{leader.name}</span><strong>{leader.count}</strong><span>{index === 0 ? 'Record' : 'Coverage'}</span></div>
              ))}
            </div>
            <p className={styles.dataNote}>Season winners from Wikidata. Clubs outside current coverage are not shown.</p>
          </div>
          <div className={styles.spotlightPanel}>
            <span className={styles.kicker}>Club spotlight</span>
            <h2>Barcelona</h2>
            <p>Camp Nou · La Liga · 1899</p>
            <div className={styles.spotlightImage}><img src="/design-lab/camp-nou-aerial.jpg" alt="Aerial view of Camp Nou" /></div>
            <div className={styles.spotlightStats}><div><strong>29</strong><span>La Liga</span></div><div><strong>5</strong><span>European Cups</span></div><div><strong>31</strong><span>players</span></div></div>
            <Link to="/design-lab/night/club">Open club profile →</Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.container} ${styles.sectionHead}`}>
          <div><span className={styles.kicker}>Play</span><h2>Four ways to test the record.</h2></div>
          <Link to="/play">All games →</Link>
        </div>
        <div className={`${styles.container} ${styles.gameGrid}`}>
          {GAMES.map(([number, title, detail, to]) => (
            <Link key={number} to={to} className={styles.gameCard}><span>{number}</span><h3>{title}</h3><p>{detail}</p><strong>Play →</strong></Link>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={`${styles.container} ${styles.sectionHead}`}>
          <div><span className={styles.kicker}>Learn</span><h2>Football, with context.</h2></div>
          <Link to="/learn">All editorial →</Link>
        </div>
        <div className={`${styles.container} ${styles.guideGrid}`}>
          {GUIDES.map((guide, index) => (
            <Link key={guide.slug} to={guide.href} className={styles.guideCard}><span>{String(index + 1).padStart(2, '0')} · {guide.category}</span><h3>{guide.title}</h3><p>{guide.dek}</p><strong>Read →</strong></Link>
          ))}
        </div>
      </section>
    </Frame>
  );
}
