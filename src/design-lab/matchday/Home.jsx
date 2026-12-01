import { Link, useNavigate } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import ClubMark from '../../components/ui/ClubMark.jsx';
import { getClub } from '../../lib/football.js';
import { clubGuides, historyFeatures, beginnerGuides } from '../../content/articles.js';
import { barcelona, barcelonaGuide, laLigaLeaders, messi, messiStats } from '../demoData.js';
import Frame from './Frame.jsx';
import styles from './styles.module.css';

const GAMES = [
  { number: '01', title: 'Daily Challenge', detail: 'Five questions, one shared UTC date', to: '/play/daily' },
  { number: '02', title: 'Career Guess', detail: 'Name the player from a documented career', to: '/play/career-guess' },
  { number: '03', title: 'Mystery Player', detail: 'Progressive clues, fair answer matching', to: '/play/mystery-player' },
  { number: '04', title: 'Club Mastery', detail: 'Test club knowledge across 17 clubs', to: '/play/club-mastery' },
];

const GUIDES = [clubGuides[1], historyFeatures[0], beginnerGuides[0]];

export default function MatchdayHome() {
  const navigate = useNavigate();
  return (
    <Frame active="home">
      <Seo
        title="Matchday — a professional football information concept"
        description="A light, data-dense football homepage concept: player profiles, club records, league tables, games and guides."
        noindex
      />
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <span className={styles.kicker}>The football archive · sourced, not scraped</span>
            <h1>The football record, in full.</h1>
            <p>
              Player records, club histories, league context, games and tools in one place. Built for supporters who want the information, not the noise.
            </p>
            <form
              className={styles.heroSearch}
              onSubmit={(event) => {
                event.preventDefault();
                const value = new FormData(event.currentTarget).get('q')?.toString().trim();
                navigate(value ? `/search?q=${encodeURIComponent(value)}` : '/search');
              }}
            >
              <label htmlFor="matchday-search" className="sr-only">Search FootyCompass</label>
              <input id="matchday-search" name="q" placeholder="Search a player, club or league" />
              <button type="submit">Search</button>
            </form>
            <div className={styles.quickLinks}>
              <span>Start with</span>
              <Link to="/players/lionel-messi">Lionel Messi</Link>
              <Link to="/clubs/barcelona">Barcelona</Link>
              <Link to="/leagues/premier-league">Premier League</Link>
              <Link to="/play/daily">Daily challenge</Link>
            </div>
          </div>
          <div className={styles.heroMedia}>
            <img src="/design-lab/camp-nou-interior.jpg" alt="Camp Nou before a Barcelona match" />
            <div className={styles.photoOverlay}>
              <span>Camp Nou · Barcelona</span>
              <span>Photo: Paolo Costa Baldi / CC BY-SA 3.0</span>
            </div>
            <div className={styles.featuredCard}>
              <img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi" />
              <div>
                <span>Featured profile</span>
                <strong>{messi.name}</strong>
                <span>{messi.nationality} · {messi.positions?.[0] || 'Forward'}</span>
              </div>
              <div className={styles.featuredStat}>
                <strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong>
                <span>career appearances</span>
              </div>
            </div>
          </div>
        </div>
        <div className={`${styles.container} ${styles.heroStats}`}>
          <div><strong>142</strong><span>players</span></div>
          <div><strong>41</strong><span>club profiles</span></div>
          <div><strong>9</strong><span>leagues</span></div>
          <div><strong>715</strong><span>dated spells</span></div>
          <div className={styles.heroStatNote}><span>Data snapshot</span><strong>29 Nov 2026</strong></div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.container} ${styles.sectionHead}`}>
          <div>
            <span className={styles.kicker}>Explore</span>
            <h2>Start with a name. Follow the record.</h2>
          </div>
          <p>Three ways into the same football database: a player, a club or a competition.</p>
        </div>
        <div className={`${styles.container} ${styles.exploreGrid}`}>
          <Link to="/design-lab/matchday/player" className={styles.exploreFeature}>
            <img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi" />
            <div className={styles.exploreBody}>
              <span>Player profile</span>
              <h3>Lionel Messi</h3>
              <p>Career totals, honours, club-by-club record and the path through the game.</p>
              <strong>Open player →</strong>
            </div>
          </Link>
          <div className={styles.exploreStack}>
            <Link to="/design-lab/matchday/club" className={styles.exploreSmall}>
              <ClubMark club={barcelona} size={50} />
              <div><span>Club profile</span><h3>Barcelona</h3><p>29 La Liga titles recorded · Camp Nou · 31 players in coverage.</p><strong>Open club →</strong></div>
            </Link>
            <Link to="/explore/leagues" className={styles.exploreSmall}>
              <span className={styles.leagueStamp}>LL</span>
              <div><span>League</span><h3>La Liga</h3><p>Clubs, title history and the context behind the table.</p><strong>Open leagues →</strong></div>
            </Link>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionTint}`}>
        <div className={`${styles.container} ${styles.split}`}>
          <div className={styles.leaders}>
            <div className={styles.sectionHeadCompact}>
              <div>
                <span className={styles.kicker}>Recorded history</span>
                <h2>La Liga title leaders</h2>
              </div>
              <Link to="/explore/leagues">All leagues →</Link>
            </div>
            <table className={styles.table}>
              <thead><tr><th>Club</th><th>Titles</th><th>Most recent recorded</th></tr></thead>
              <tbody>
                {laLigaLeaders.map((leader) => {
                  const club = getClub(leader.clubId);
                  const honour = club?.honours?.find((item) => item.competition === 'La Liga');
                  return (
                    <tr key={leader.clubId}>
                      <td><span className={styles.tableClub}><ClubMark club={club || { name: leader.name }} size={28} />{leader.name}</span></td>
                      <td className={styles.tableNumber}>{leader.count}</td>
                      <td>{honour?.seasons?.at(-1)?.label || 'Not recorded'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className={styles.dataNote}>Title leaders within current FootyCompass coverage. Season winners are recorded in Wikidata; clubs outside coverage, such as Athletic Club, are not shown.</p>
          </div>
          <aside className={styles.spotlight}>
            <span className={styles.kicker}>Club spotlight</span>
            <div className={styles.spotlightHead}>
              <ClubMark club={barcelona} size={62} />
              <div><h2>Barcelona</h2><span>La Liga · Camp Nou · Est. 1899</span></div>
            </div>
            <img src="/design-lab/camp-nou-aerial.jpg" alt="Aerial view of Camp Nou" />
            <p>{barcelonaGuide?.dek}</p>
            <div className={styles.spotlightStats}>
              <div><strong>29</strong><span>La Liga</span></div>
              <div><strong>5</strong><span>European Cups</span></div>
              <div><strong>31</strong><span>players in coverage</span></div>
            </div>
            <Link to="/design-lab/matchday/club" className={styles.darkButton}>Open club profile</Link>
          </aside>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.container} ${styles.sectionHead}`}>
          <div>
            <span className={styles.kicker}>Play</span>
            <h2>Four games. No filler questions.</h2>
          </div>
          <Link to="/play" className={styles.textLink}>All games →</Link>
        </div>
        <div className={`${styles.container} ${styles.gameGrid}`}>
          {GAMES.map((game) => (
            <Link key={game.number} to={game.to} className={styles.gameItem}>
              <span>{game.number}</span>
              <h3>{game.title}</h3>
              <p>{game.detail}</p>
              <strong>Play →</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionTint}`}>
        <div className={`${styles.container} ${styles.sectionHead}`}>
          <div>
            <span className={styles.kicker}>Learn</span>
            <h2>The stories behind the records.</h2>
          </div>
          <Link to="/learn" className={styles.textLink}>All guides →</Link>
        </div>
        <div className={`${styles.container} ${styles.guideGrid}`}>
          {GUIDES.map((guide) => (
            <Link key={guide.slug} to={guide.href} className={styles.guideItem}>
              <span>{guide.category} · {guide.readingTime} min</span>
              <h3>{guide.title}</h3>
              <p>{guide.dek}</p>
              <strong>Read →</strong>
            </Link>
          ))}
        </div>
      </section>

    </Frame>
  );
}
