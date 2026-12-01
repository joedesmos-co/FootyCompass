import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import CompassMark from '../components/brand/CompassMark.jsx';
import useDesignLabReady from './useDesignLabReady.js';
import styles from './DesignLabIndex.module.css';
import './fonts.css';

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
        title="FootyCompass redesign — design validation lab"
        description="Three visual directions for the FootyCompass redesign: Matchday, Heritage and Night Match. Reference pages only; no site-wide redesign has been applied."
        noindex
      />
      <header className={styles.header}>
        <div className={styles.container}>
          <Link to="/" className={styles.brand}>
            <CompassMark size={30} title={null} />
            <span>FootyCompass <em>design lab</em></span>
          </Link>
          <div className={styles.headerMeta}>Reference designs · 30 Nov 2026</div>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div>
              <span className={styles.eyebrow}>Phase 1 · visual validation</span>
              <h1>Three directions. One football product.</h1>
              <p>
                The Rebirth build is preserved as a working baseline. This lab contains only three reference pages per direction: homepage, player profile and club profile. No navigation or production surface has been restyled.
              </p>
              <div className={styles.heroActions}>
                <Link to="/" className={styles.secondary}>Open the current Rebirth site</Link>
                <span>Owner approval required before any direction is applied site-wide.</span>
              </div>
            </div>
            <aside className={styles.brief}>
              <span className={styles.eyebrow}>Shared data</span>
              <ul>
                <li>142 players · 715 dated spells · 41 club profiles</li>
                <li>Messi career statistics from Wikipedia, CC BY-SA</li>
                <li>Photos from Wikimedia Commons with attribution</li>
                <li>No fabricated statistics, ratings or crests</li>
              </ul>
              <Link to="/design-lab/matchday" className={styles.briefLink}>Start with Matchday →</Link>
            </aside>
          </div>
        </section>

        <section className={styles.directions}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <div>
                <span className={styles.eyebrow}>Choose a direction</span>
                <h2>Same information. Different product character.</h2>
              </div>
              <p>Each card opens the homepage. Use the reference bar on every page to review the player and club profiles.</p>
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
              <span className={styles.eyebrow}>What this is testing</span>
              <h2>Density, hierarchy and football credibility.</h2>
            </div>
            <div className={styles.noteList}>
              <p><strong>Not more features.</strong> The same verified data is presented with compact tabs, real tables and photography instead of oversized cards and long scrolls.</p>
              <p><strong>One light direction is mandatory.</strong> Matchday uses white, navy and blue. Heritage is a warm editorial alternative. Night Match is a premium broadcast treatment, not a return to green/lime gaming UI.</p>
              <p><strong>No proprietary assets.</strong> Photos are Wikimedia Commons assets with licence links in the asset manifest. Club marks remain original FootyCompass graphics; no crests or league logos are used.</p>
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
            <Link to="/design-lab/heritage">Heritage</Link>
            <Link to="/design-lab/night">Night Match</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
