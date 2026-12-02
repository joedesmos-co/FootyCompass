import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import CompassMark from '../components/brand/CompassMark.jsx';
import useDesignLabReady from './useDesignLabReady.js';
import manifest from './assetManifest.json';
import styles from './DesignLabIndex.module.css';
import './fonts.css';

export default function DesignLabCredits() {
  useDesignLabReady();
  return (
    <div className={styles.page}>
      <Seo title="Design lab credits and licences" description="Image, statistics and font credits for the FootyCompass redesign reference pages." noindex />
      <header className={styles.header}>
        <div className={styles.container}>
          <Link to="/design-lab" className={styles.brand}><CompassMark size={30} title={null} /><span>FootyCompass <em>design lab</em></span></Link>
          <div className={styles.headerMeta}>Credits & licences · 1 Dec 2026</div>
        </div>
      </header>
      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
            <span className={styles.eyebrow}>Attribution</span>
            <h1>Credits, licences and sources.</h1>
            <p>The Football Culture reference pages use a small set of openly licensed photographs, a 1948 match programme and one clearly labeled statistics fixture. This page records the author, licence, source and required credit.</p>
          </div>
        </section>
        <section className={styles.directions}>
          <div className={styles.container}>
            <div className={styles.sectionHead}><div><span className={styles.eyebrow}>Photography</span><h2>Images</h2></div><p>Downloaded from Wikimedia Commons, resized for layout and used editorially. No club crests or league logos are used as assets.</p></div>
            <div className={styles.creditList}>
              {manifest.assets.map((asset) => (
                <article key={asset.id} className={styles.creditRow}>
                  <div><h3>{asset.title}</h3><p>{asset.author}</p></div>
                  <div><span>{asset.license}</span><a href={asset.licenseUrl} target="_blank" rel="noreferrer">Licence ↗</a></div>
                  <div><a href={asset.sourceUrl} target="_blank" rel="noreferrer">Wikimedia Commons source ↗</a><p>{asset.creditText}</p></div>
                  <p className={styles.creditNote}>{asset.rightsNotes}</p>
                </article>
              ))}
            </div>
            <p className={styles.noteSmall}>Machine-readable asset manifest: <a href="/design-lab/assets.json">/design-lab/assets.json</a>. Full research: <span>docs/REDESIGN_CULTURE.md</span> and <span>docs/REDESIGN_RESEARCH.md</span>.</p>
          </div>
        </section>
        <section className={styles.notes}>
          <div className={`${styles.container} ${styles.notesGrid}`}>
            <div><span className={styles.eyebrow}>Statistics</span><h2>Data fixture</h2></div>
            <div className={styles.noteList}>
              <p><strong>{manifest.statisticsSources[0].name}</strong> · {manifest.statisticsSources[0].license} · retrieved {manifest.statisticsSources[0].retrievedAt}.</p>
              <p>{manifest.statisticsSources[0].coverageNote} {manifest.statisticsSources[0].limitations}</p>
              <p><a href={manifest.statisticsSources[0].url} target="_blank" rel="noreferrer">Open the Wikipedia source table ↗</a></p>
              <p>FootyCompass identity and career data comes from Wikidata CC0. This fixture is not the site-wide statistics pipeline.</p>
            </div>
          </div>
        </section>
        <section className={styles.directions}>
          <div className={styles.container}>
            <div className={styles.sectionHead}><div><span className={styles.eyebrow}>Typography</span><h2>Fonts</h2></div><p>All typefaces are self-hosted under the SIL Open Font License 1.1. Licence files sit beside the font files.</p></div>
            <div className={styles.creditList}>
              {manifest.fonts.map((font) => <div key={font.family} className={styles.creditRow}><div><h3>{font.family}</h3><p>{font.license}</p></div><div><a href={font.licenseFile} target="_blank" rel="noreferrer">Licence file ↗</a></div></div>)}
            </div>
          </div>
        </section>
      </main>
      <footer className={styles.footer}><div className={`${styles.container} ${styles.footerRow}`}><span>FootyCompass design lab · noindex · no production deployment</span><div><Link to="/design-lab">Design lab</Link><Link to="/">Current site</Link></div></div></footer>
    </div>
  );
}
