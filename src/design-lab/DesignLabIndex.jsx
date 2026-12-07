import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import CompassMark from '../components/brand/CompassMark.jsx';
import useDesignLabReady from './useDesignLabReady.js';
import styles from './DesignLabIndex.module.css';
import './fonts.css';
import './culture/fonts.css';

const DIRECTIONS = [
  {
    id: 'matchday',
    label: 'Direction A',
    name: 'Matchday',
    description: 'A light, white-and-navy sports product with condensed headlines, dense tables and broadcast-style photography. Closest to a modern Premier League or NHL information site.',
    type: 'Light sports product',
    colors: ['#ffffff', '#0a1f3d', '#0b5cff', '#e7eef8'],
    font: 'Barlow Condensed / Instrument Sans',
  },
  {
    id: 'heritage',
    label: 'Direction B',
    name: 'Heritage',
    description: 'A cream, claret and ink editorial system with a serif voice, asymmetric composition and long-form confidence. Football as an archive worth reading.',
    type: 'Editorial archive',
    colors: ['#f6f0e4', '#171511', '#7b1f2d', '#c39a52'],
    font: 'Newsreader / Archivo',
  },
  {
    id: 'night',
    label: 'Direction C',
    name: 'Night Match',
    description: 'A deep navy, photograph-led broadcast system with cobalt and amber accents, oversized names and high-density data. Premium match-night energy, not a gaming dashboard.',
    type: 'Premium broadcast',
    colors: ['#07111f', '#f4f7fb', '#2f6bff', '#f0b44d'],
    font: 'Archivo / Instrument Sans',
  },
];

export default function DesignLabIndex() {
  useDesignLabReady();
  return (
    <div className={styles.page}>
      <Seo
        title="FootyCompass redesign — Football Culture review"
        description="The revised Football Culture direction for FootyCompass: programme-inspired editorial, collectible player cards, club files, a daily game and a working tactics board. Reference pages only; no site-wide redesign has been applied."
        noindex
      />
      <header className={styles.header}>
        <div className={styles.container}>
          <Link to="/" className={styles.brand}>
            <CompassMark size={30} title={null} />
            <span>FootyCompass <em>design lab</em></span>
          </Link>
          <div className={styles.headerMeta}>Football Culture review · 1 Dec 2026 · <Link to="/design-lab/review">Compare the three directions ↗</Link> · <Link to="/design-lab/flair">Open Flair ↗</Link></div>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div>
              <span className={styles.eyebrow}>Phase 2 · one revised direction</span>
              <h1>Football culture. Not a generic dashboard.</h1>
              <p>
                Heritage was the starting point. This is a new system built from matchday programmes, collectible player cards, terrace photography, tactics boards and working football tools — one coherent direction, not three colour variations.
              </p>
              <div className={styles.heroActions}>
                <Link to="/design-lab/culture" className={styles.primary}>Open Football Culture</Link>
                <Link to="/design-lab/review" className={styles.secondary}>Open the visual review</Link>
                <Link to="/" className={styles.secondary}>Open the current Rebirth site</Link>
                <span>Owner approval is still required before any site-wide application.</span>
              </div>
            </div>
            <aside className={styles.brief}>
              <span className={styles.eyebrow}>What is in the reference</span>
              <ul>
                <li>Homepage, player file, club file, active daily game and working XI builder</li>
                <li>142 players · 41 club profiles · 9 leagues · 715 dated spells</li>
                <li>1948 programme and 1950s terrace archive, licensed and attributed</li>
                <li>Messi career fixture from Wikipedia, CC BY-SA; no ratings or invented numbers</li>
              </ul>
              <Link to="/design-lab/culture" className={styles.briefLink}>Start with the front page →</Link>
            </aside>
          </div>
        </section>

        <section className={styles.directions}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <div>
                <span className={styles.eyebrow}>Phase 3 · three working experiments</span>
                <h2>Three ways to feel football.</h2>
              </div>
              <p>Each direction is a complete five-surface proof: front page, player directory, player file, club file and game interface. They are isolated from the live site and noindex.</p>
            </div>
            <div className={styles.directionGrid}>
              <article className={styles.directionCard}>
                <div className={styles.swatches}><span style={{ background: '#080b0d' }} /><span style={{ background: '#d7ff3f' }} /><span style={{ background: '#ff5c35' }} /><span style={{ background: '#f4f7f1' }} /></div>
                <div className={styles.directionTop}><span>Direction 01</span><span>Broadcast</span></div>
                <h3>Football Broadcast</h3>
                <p>Full-bleed photography, a live-desk scoreboard, squad sheets and a quiz built like a studio segment. Loud, contemporary and data-forward.</p>
                <div className={styles.typeSample} style={{ fontFamily: 'Anton' }}>Aa <span>Anton / Barlow Condensed</span></div>
                <div className={styles.directionLinks}><Link to="/design-lab/broadcast">Open the five-surface proof →</Link></div>
              </article>
              <article className={styles.directionCard}>
                <div className={styles.swatches}><span style={{ background: '#f4edda' }} /><span style={{ background: '#a83f28' }} /><span style={{ background: '#2b3a2f' }} /><span style={{ background: '#23271f' }} /></div>
                <div className={styles.directionTop}><span>Direction 02</span><span>Collection</span></div>
                <h3>Football Collection</h3>
                <p>A football album of real player cards, career stamps and club checklists. Collectible without invented ratings, rarity or pack mechanics.</p>
                <div className={styles.typeSample} style={{ fontFamily: 'Fraunces' }}>Aa <span>Fraunces / Instrument Sans</span></div>
                <div className={styles.directionLinks}><Link to="/design-lab/collection">Open the five-surface proof →</Link></div>
              </article>
              <article className={styles.directionCard}>
                <div className={styles.swatches}><span style={{ background: '#f2e9d7' }} /><span style={{ background: '#9d2f24' }} /><span style={{ background: '#b7833f' }} /><span style={{ background: '#1d1b16' }} /></div>
                <div className={styles.directionTop}><span>Direction 03</span><span>Culture</span></div>
                <h3>Football Culture</h3>
                <p>Programme covers, terrace photography, editorial indexes and a pub-quiz voice. The archive as a football publication, not a dashboard.</p>
                <div className={styles.typeSample} style={{ fontFamily: 'Newsreader' }}>Aa <span>Newsreader / Instrument Sans</span></div>
                <div className={styles.directionLinks}><Link to="/design-lab/culture-proof">Open the five-surface proof →</Link></div>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.notes}>
          <div className={`${styles.container} ${styles.notesGrid}`}>
            <div>
              <span className={styles.eyebrow}>Playable prototype · not in Games navigation</span>
              <h2>Connection Five.</h2>
              <p>Two careers that never overlapped. One player who shared a club with both. The prototype uses only validated teammate overlaps, checks every distractor and runs for five rounds with a shareable result.</p>
              <div className={styles.featuredLinks}><Link to="/design-lab/connections" className={styles.featuredPrimary}>Play the prototype →</Link></div>
            </div>
            <div className={styles.brief}>
              <span className={styles.eyebrow}>What it proves</span>
              <ul>
                <li>24 validated two-step connection puzzles</li>
                <li>Portrait-led player cards and career club chips</li>
                <li>Immediate explanation and profile links</li>
                <li>Five-round score, local replay and share</li>
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.directions}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <div>
                <span className={styles.eyebrow}>New experiences · isolated prototypes</span>
                <h2>Four ways into the record.</h2>
              </div>
              <p>All four use the real FootyCompass snapshot and stay outside the primary navigation until owner review.</p>
            </div>
            <div className={styles.directionGrid}>
              <article className={styles.directionCard}>
                <div className={styles.directionTop}><span>Experience 01</span><span>Career atlas</span></div>
                <h3>Football Journey</h3>
                <p>A career map with club and country stages, chronology, club totals and a full accessible table alternative.</p>
                <div className={styles.directionLinks}><Link to="/design-lab/journey">Open Football Journey →</Link></div>
              </article>
              <article className={styles.directionCard}>
                <div className={styles.directionTop}><span>Experience 02</span><span>Historical club</span></div>
                <h3>Football Time Machine</h3>
                <p>Select a club and season for the match record, players in coverage, honours and context — without pretending it is a confirmed lineup.</p>
                <div className={styles.directionLinks}><Link to="/design-lab/time-machine">Open the Time Machine →</Link></div>
              </article>
              <article className={styles.directionCard}>
                <div className={styles.directionTop}><span>Experience 03</span><span>Comparison</span></div>
                <h3>Head to Head</h3>
                <p>Compare compatible career, season and international scopes. Missing values stay missing; no overall rating or superiority verdict.</p>
                <div className={styles.directionLinks}><Link to="/design-lab/head-to-head">Open Head to Head →</Link></div>
              </article>
              <article className={styles.directionCard}>
                <div className={styles.directionTop}><span>Experience 04</span><span>Local passport</span></div>
                <h3>Football Passport</h3>
                <p>A local-first record of players, clubs, leagues and challenges explored. Optional, erasable, no account or randomised packs.</p>
                <div className={styles.directionLinks}><Link to="/design-lab/passport">Open the Passport →</Link></div>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.featured}>
          <div className={styles.container}>
            <div className={styles.featuredGrid}>
              <div className={styles.featuredCopy}>
                <span className={styles.featuredKicker}>Concept 04 / the revised direction</span>
                <h2>Football Culture</h2>
                <p className={styles.featuredDeck}>
                  Programme paper, terrace photography, collectible cards and a scoreboard game. Built to feel like a football destination — dense with records, stories and things to do, not a software landing page.
                </p>
                <div className={styles.featuredRules}>
                  <span>Paper, not plastic</span>
                  <span>Football first</span>
                  <span>Verified records</span>
                  <span>Working tools</span>
                </div>
                <div className={styles.featuredLinks}>
                  <Link to="/design-lab/culture" className={styles.featuredPrimary}>Front page →</Link>
                  <Link to="/design-lab/culture/player">Player file →</Link>
                  <Link to="/design-lab/culture/club">Club file →</Link>
                  <Link to="/design-lab/culture/game">Daily game →</Link>
                  <Link to="/design-lab/culture/xi">XI builder →</Link>
                </div>
              </div>
              <div className={styles.featuredVisual}>
                <img src="/design-lab/culture/programme-1948.jpg" alt="Cover of a 1948 Yiewsley versus Berkhamsted football programme" />
                <div className={styles.featuredStamp}>Issue 01</div>
                <div className={styles.featuredOverlay}>
                  <span>The archive is the product</span>
                  <strong>Football culture,<br />kept in print.</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.directions}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <div>
                <span className={styles.eyebrow}>Phase 1 archive</span>
                <h2>The three earlier directions.</h2>
              </div>
              <p>Kept for comparison and safety. Heritage is the starting point for Football Culture, but the new direction is a separate system, not a recolour.</p>
            </div>
            <div className={styles.directionGrid}>
              {DIRECTIONS.map((direction) => (
                <article key={direction.id} className={styles.directionCard}>
                  <div className={styles.swatches}>
                    {direction.colors.map((color) => <span key={color} style={{ background: color }} />)}
                  </div>
                  <div className={styles.directionTop}>
                    <span>{direction.label}</span>
                    <span>{direction.type}</span>
                  </div>
                  <h3>{direction.name}</h3>
                  <p>{direction.description}</p>
                  <div className={styles.typeSample} style={{ fontFamily: direction.id === 'matchday' ? 'Barlow Condensed' : direction.id === 'heritage' ? 'Newsreader' : 'Archivo' }}>
                    Aa <span>{direction.font}</span>
                  </div>
                  <div className={styles.directionLinks}>
                    <Link to={`/design-lab/${direction.id}`}>Home →</Link>
                    <Link to={`/design-lab/${direction.id}/player`}>Player →</Link>
                    <Link to={`/design-lab/${direction.id}/club`}>Club →</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.notes}>
          <div className={`${styles.container} ${styles.notesGrid}`}>
            <div>
              <span className={styles.eyebrow}>The design argument</span>
              <h2>One system. Five useful football surfaces.</h2>
            </div>
            <div className={styles.noteList}>
              <p><strong>Not a retro novelty.</strong> Programme typography, archive paper and collectible cards are used to organise real records and stories. The interface remains scannable, responsive and practical.</p>
              <p><strong>Football-specific tools.</strong> The daily game uses a scoreboard, locked answers and match notes. The XI builder is a working pitch with seven formations, local saves and a designed PNG export.</p>
              <p><strong>Honest data.</strong> Only verified career totals and recorded club coverage are shown. Missing all-time leaders, current squads and advanced metrics are disclosed rather than estimated.</p>
              <p><strong>Licensed culture.</strong> Photographs and the 1948 programme are recorded in the asset manifest. Club marks remain original FootyCompass graphics; no crests or league logos are used.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerRow}`}>
          <span>FootyCompass design lab · not indexed · not deployed</span>
          <div>
            <Link to="/">Current site</Link>
            <Link to="/sources">Data sources</Link>
            <Link to="/design-lab/credits">Credits</Link>
            <Link to="/design-lab/culture">Football Culture</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
