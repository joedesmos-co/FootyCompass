import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { ButtonLink } from '../components/ui/Button.jsx';
import CompassMark from '../components/brand/CompassMark.jsx';
import styles from '../styles/tools.module.css';

export default function ToolsPage() {
  return (
    <>
      <Seo
        title="Football lineup tools — Starting XI and Dream Team builders"
        description="Build a football starting XI on a real pitch: seven formations, searchable player pool, local saves and a polished PNG export. Then build an all-time dream team."
        path="/tools"
      />
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Tools' }]} />
          <div className={styles.heroGrid}>
            <div>
              <span className="eyebrow">Tools / build</span>
              <h1 className={styles.heroTitle}>Pick a formation. Argue about the XI.</h1>
              <p className={styles.heroLede}>
                A genuinely functional football lineup builder: a real pitch, eleven selectable positions, searchable players, local saves and a clean image export. No logos, no photographs, no dead buttons.
              </p>
              <div className={styles.heroActions}>
                <ButtonLink to="/tools/xi-builder" size="lg">Build a Starting XI</ButtonLink>
                <Link to="/tools/dream-team" className={styles.toolCardCta}>Open Dream Team →</Link>
              </div>
            </div>
            <div className={styles.heroMark} aria-hidden="true">
              <CompassMark size={170} title={null} />
              <span>11 positions · 7 formations</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className={styles.toolGrid}>
            <Link to="/tools/xi-builder" className={styles.toolCard}>
              <div>
                <span className="eyebrow">Tool 01</span>
                <h2>Starting XI Builder</h2>
                <p>A formation-first builder with position-aware recommendations, replace and remove controls, a custom title and a downloadable PNG.</p>
                <span className={styles.toolCardCta}>Open the builder →</span>
              </div>
              <div className={styles.toolCardVisual} aria-hidden="true">
                <div className={styles.miniPitch}>
                  {Array.from({ length: 11 }).map((_, index) => <span key={index}>{index === 0 ? 'GK' : index < 5 ? 'DF' : index < 8 ? 'MF' : 'FW'}</span>)}
                </div>
              </div>
            </Link>
            <Link to="/tools/dream-team" className={styles.toolCard}>
              <div>
                <span className="eyebrow">Tool 02</span>
                <h2>Dream Team Builder</h2>
                <p>Start with an all-time XI, a club’s legends, a nationality squad or a blank canvas. Same builder, different player pool.</p>
                <span className={styles.toolCardCta}>Open Dream Team →</span>
              </div>
              <div className={styles.toolCardVisual} aria-hidden="true">
                <div className={styles.miniPitch} style={{ aspectRatio: '1 / 1', gridTemplateColumns: '1fr 1fr 1fr' }}>
                  {['GK', 'DF', 'DF', 'MF', 'MF', 'MF', 'FW', 'FW', 'FW', '★', '↗'].map((label, index) => <span key={index}>{label}</span>)}
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHeading eyebrow="What works" title="A tool, not a mockup." description="Every control changes the lineup. Every save persists. Every export is generated from the same data you see on screen." />
          <div className={styles.features}>
            <div className={styles.feature}><span>01</span><h3>Seven formations</h3><p>4-3-3, 4-2-3-1, 4-4-2, 3-5-2, 3-4-3, 4-1-4-1 and 5-3-2. Change shape without losing your players.</p></div>
            <div className={styles.feature}><span>02</span><h3>Searchable pool</h3><p>Filter by role or club, search by name, and see recommendations based on the broad position in the archive.</p></div>
            <div className={styles.feature}><span>03</span><h3>Local saves</h3><p>Saved lineups stay in your browser. No account, no server, no marketing list. Clear them any time.</p></div>
            <div className={styles.feature}><span>04</span><h3>PNG export</h3><p>Export a 1200×1600 image with your title, formation, players and subtle FootyCompass branding.</p></div>
            <div className={styles.feature}><span>05</span><h3>Touch and keyboard</h3><p>Tap a position on mobile, use the picker on desktop, or tab through the pitch and controls. Touch targets are sized for real use.</p></div>
            <div className={styles.feature}><span>06</span><h3>Legal visuals</h3><p>Original typographic marks drawn from club colours. No official crests or player photographs in the export.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
