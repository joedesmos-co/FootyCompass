import { Link, useNavigate } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import ClubMark from '../../components/ui/ClubMark.jsx';
import { getClub, getPlayer } from '../../lib/football.js';
import { clubGuides, historyFeatures, beginnerGuides } from '../../content/articles.js';
import { barcelonaGuide, laLigaLeaders, messiStats } from '../demoData.js';
import Frame from './Frame.jsx';
import styles from './styles.module.css';

const featurePlayers = ['lionel-messi', 'marta', 'erling-haaland'].map(getPlayer).filter(Boolean);
const featureClubs = ['barcelona', 'liverpool', 'boca-juniors'].map(getClub).filter(Boolean);
const leagueLinks = ['/leagues/la-liga', '/leagues/premier-league', '/leagues/serie-a'];

const featureGuides = [clubGuides[1], historyFeatures[1], beginnerGuides[1]].filter(Boolean);

export default function HeritageHome() {
  const navigate = useNavigate();
  return (
    <Frame active="home">
      <Seo title="Heritage — a football archive concept" description="A cream-and-claret editorial football archive concept with serif typography, photography and compact data." noindex />
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <span className={styles.issue}>Issue 01 · The archive</span>
            <h1>Every club.<br />Every career.<br /><em>Properly told.</em></h1>
            <p>
              A sourced football archive for supporters who want the story behind the badge, the career behind the player and the context behind the competition.
            </p>
            <form className={styles.searchLarge} onSubmit={(event) => { event.preventDefault(); const value = new FormData(event.currentTarget).get('q')?.toString().trim(); navigate(value ? `/search?q=${encodeURIComponent(value)}` : '/search'); }}>
              <input name="q" placeholder="Search a player, club or league" aria-label="Search FootyCompass" />
              <button type="submit">Search the archive</button>
            </form>
            <div className={styles.heroMeta}><span>142 players</span><span>41 club profiles</span><span>9 leagues</span><span>715 dated spells</span></div>
          </div>
          <figure className={styles.heroFigure}>
            <img src="/design-lab/camp-nou-interior.jpg" alt="Camp Nou before a Barcelona match" />
            <figcaption><span>The pre-match line, Camp Nou.</span><span>Paolo Costa Baldi · CC BY-SA 3.0</span></figcaption>
          </figure>
        </div>
      </section>

      <section className={`${styles.section} ${styles.leadSection}`}>
        <div className={`${styles.container} ${styles.leadGrid}`}>
          <article className={styles.leadStory}>
            <Link to="/design-lab/heritage/club" className={styles.leadImage}><img src="/design-lab/camp-nou-aerial.jpg" alt="Camp Nou aerial" /><span>Club guide · Barcelona</span></Link>
            <div className={styles.leadBody}>
              <span className={styles.kicker}>The big read</span>
              <h2>{barcelonaGuide?.title}</h2>
              <p>{barcelonaGuide?.dek}</p>
              <Link to="/design-lab/heritage/club">Read the club profile and guide →</Link>
            </div>
          </article>
          <aside className={styles.numbersPanel}>
            <span className={styles.kicker}>The numbers</span>
            <h2>One career, measured properly.</h2>
            <div className={styles.numberRow}><strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong><span>career appearances</span></div>
            <div className={styles.numberRow}><strong>{messiStats.totals.career.goals.toLocaleString('en-GB')}</strong><span>career goals</span></div>
            <div className={styles.numberRow}><strong>{messiStats.totals.international.apps}</strong><span>Argentina caps</span></div>
            <div className={styles.numberRow}><strong>8</strong><span>Ballon d’Or awards</span></div>
            <p>Source: Wikipedia career statistics, retrieved 30 November 2026. Season-level coverage is a design fixture; the full data plan is documented separately.</p>
            <Link to="/design-lab/heritage/player">Open the Messi profile →</Link>
          </aside>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.container} ${styles.sectionHead}`}>
          <div><span className={styles.kicker}>The archive</span><h2>Start with something specific.</h2></div>
          <p>No infinite feed. Three doors into the same sourced record.</p>
        </div>
        <div className={`${styles.container} ${styles.indexGrid}`}>
          <div className={styles.indexColumn}>
            <span className={styles.indexTitle}>Players</span>
            {featurePlayers.map((player) => (
              <Link key={player.id} to={player.id === 'lionel-messi' ? '/design-lab/heritage/player' : `/players/${player.id}`} className={styles.indexRow}>
                <span className={styles.indexNumber}>{player.birthYear}</span>
                <span><strong>{player.name}</strong><small>{player.nationality} · {player.positions?.[0] || 'Footballer'}</small></span>
                <span>→</span>
              </Link>
            ))}
            <Link to="/explore/players" className={styles.indexAll}>All 142 players →</Link>
          </div>
          <div className={styles.indexColumn}>
            <span className={styles.indexTitle}>Clubs</span>
            {featureClubs.map((club) => (
              <Link key={club.id} to={club.id === 'barcelona' ? '/design-lab/heritage/club' : `/clubs/${club.id}`} className={styles.indexRow}>
                <ClubMark club={club} size={34} />
                <span><strong>{club.name}</strong><small>{club.leagueName || 'Club profile'} · {club.playerCount} players in coverage</small></span>
                <span>→</span>
              </Link>
            ))}
            <Link to="/explore/clubs" className={styles.indexAll}>All club profiles →</Link>
          </div>
          <div className={styles.indexColumn}>
            <span className={styles.indexTitle}>Competitions</span>
            {['La Liga', 'Premier League', 'Serie A'].map((name, index) => (
              <Link key={name} to={leagueLinks[index]} className={styles.indexRow}>
                <span className={styles.indexNumber}>{['LL', 'PL', 'SA'][index]}</span>
                <span><strong>{name}</strong><small>{index === 0 ? '29 titles recorded for Barcelona' : 'Clubs, players and title history'}</small></span>
                <span>→</span>
              </Link>
            ))}
            <Link to="/explore/leagues" className={styles.indexAll}>All nine leagues →</Link>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.inkSection}`}>
        <div className={`${styles.container} ${styles.inkGrid}`}>
          <div>
            <span className={styles.kickerLight}>Play</span>
            <h2>Four games with a real question underneath.</h2>
            <div className={styles.gameList}>
              <Link to="/play/daily"><span>01</span><strong>Daily Challenge</strong><small>Five questions · shared UTC date</small></Link>
              <Link to="/play/career-guess"><span>02</span><strong>Career Guess</strong><small>Documented clubs · fair answer matching</small></Link>
              <Link to="/play/mystery-player"><span>03</span><strong>Mystery Player</strong><small>Progressive clues · no invented facts</small></Link>
              <Link to="/play/club-mastery"><span>04</span><strong>Club Mastery</strong><small>Club-specific knowledge · 17 clubs</small></Link>
            </div>
          </div>
          <div className={styles.latest}>
            <span className={styles.kickerLight}>Elsewhere in the archive</span>
            {featureGuides.map((guide, index) => (
              <Link key={guide.slug} to={guide.href} className={styles.latestRow}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div><strong>{guide.title}</strong><small>{guide.category} · {guide.readingTime} min</small></div>
              </Link>
            ))}
            <Link to="/learn" className={styles.lightLink}>All editorial →</Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.container} ${styles.tableHead}`}>
          <div><span className={styles.kicker}>Recorded history</span><h2>La Liga, in titles.</h2></div>
          <Link to="/explore/leagues">Competition index →</Link>
        </div>
        <div className={`${styles.container} ${styles.historyTable}`}>
          {laLigaLeaders.map((leader, index) => (
            <div key={leader.clubId} className={styles.historyRow}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <span>{leader.name}</span>
              <strong>{leader.count}</strong>
              <span>{index === 0 ? 'The record' : 'Recorded in coverage'}</span>
            </div>
          ))}
        </div>
        <p className={`${styles.container} ${styles.dataNote}`}>Title counts from season winners recorded in Wikidata. Clubs outside current coverage are not included.</p>
      </section>
    </Frame>
  );
}
