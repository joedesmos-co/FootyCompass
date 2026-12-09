import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import styles from '../styles/static.module.css';

export default function EditorialPage() {
  return (
    <>
      <Seo
        title="Editorial standards"
        description="How FootyCompass researches, writes and corrects its club guides, history features and beginner explainers."
        path="/editorial"
      />
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Editorial standards' }]} />
          <span className="eyebrow">Editorial</span>
          <h1>Original writing, visible sources, no filler.</h1>
          <p className={styles.lede}>
            FootyCompass publishes a small number of substantial articles rather than a large number of template pages. Each article has a reason to exist, a specific angle and a source list.
          </p>
        </div>
      </section>
      <section className={styles.body}>
        <div className={`container ${styles.legalGrid}`}>
          <article className={`${styles.prose} ${styles.article}`}>
            <h2>What we publish</h2>
            <p>
              Club guides explain identity, history, ground, honours, legends, rivalries and matchday culture. History features take a single idea — Total Football, El Clásico, the number 10, the women’s game, the World Cup — and explain why it matters. Beginner guides explain positions, formations, offside, transfer windows, competition formats and statistics in plain language.
            </p>
            <p>
              Articles are connected to the database: a club guide links to the club profile and the players in our coverage; a history feature links to the players and clubs that illustrate the argument. Those links are part of the research, not decoration.
            </p>

            <h2>How we research</h2>
            <ul>
              <li>Start with a specific question or argument, not a keyword.</li>
              <li>Use reliable secondary sources and, where possible, the primary record for dates and honours.</li>
              <li>Keep factual claims specific. Avoid invented colour, fake quotes and unsupported “atmosphere” descriptions.</li>
              <li>Separate data (sourced fields) from interpretation (editorial argument).</li>
              <li>Link the sources on the page so a reader can check the claim.</li>
            </ul>

            <h2>What we do not publish</h2>
            <p>
              We do not publish mass-generated club pages, generic “top 10” lists, fake transfer news, invented statistics or articles that exist only to target a search phrase. We do not use AI-generated player profiles as a substitute for a source. If we cannot support a claim, we cut it or mark the limit.
            </p>
            <p>
              We do not use official club crests. Licensed editorial photography is documented in the asset manifest. The visual language remains original: typographic marks, pitch diagrams and editorial graphics.
            </p>

            <h2>Corrections</h2>
            <p>
              Corrections are published when the evidence supports them. A correction request should include the URL, the disputed sentence and a source. We do not remove a factual record because a club or player prefers a different narrative; we do correct errors. The <Link to="/contact">contact page</Link> explains how to submit a correction.
            </p>

            <h2>Freshness</h2>
            <p>
              The data snapshot has a visible retrieval date. Editorial pages are reviewed when the underlying facts change or when a reader provides a better source. The site does not pretend to be a live news service.
            </p>

            <h2>Independence</h2>
            <p>
              FootyCompass is not affiliated with any club, league or federation. Commercial relationships do not determine factual records. Google AdSense is integrated on substantial public pages, but ad units and automatic placements are disabled pending site review and consent configuration. Advertising does not give advertisers approval over editorial content.
            </p>
          </article>
          <aside className={styles.aside}>
            <div className={styles.asideBlock}>
              <span className="eyebrow">Editorial checklist</span>
              <ul className={styles.factList}>
                <li><span>Specific angle</span><strong>Required</strong></li>
                <li><span>Source list</span><strong>Required</strong></li>
                <li><span>Data links</span><strong>Checked</strong></li>
                <li><span>Original imagery</span><strong>Required</strong></li>
                <li><span>Correction route</span><strong>Visible</strong></li>
              </ul>
            </div>
            <div className={styles.asideBlock}>
              <span className="eyebrow">Read next</span>
              <div className={styles.asideLinks}>
                <Link to="/sources">Data sources →</Link>
                <Link to="/learn/club-guides">Club guides →</Link>
                <Link to="/learn/history">History features →</Link>
                <Link to="/contact">Corrections →</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
