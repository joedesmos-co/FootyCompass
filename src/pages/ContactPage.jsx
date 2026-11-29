import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import styles from '../styles/static.module.css';

const ISSUES_URL = 'https://github.com/joedesmos-co/FootyCompass/issues';

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact and corrections"
        description="Report a data error, suggest a correction, or send editorial feedback to FootyCompass. Include the page URL and a reliable source."
        path="/contact"
      />
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <span className="eyebrow">Contact</span>
          <h1>Tell us what is wrong. Or what is missing.</h1>
          <p className={styles.lede}>
            FootyCompass is a small independent project. The fastest and most transparent route for a correction is the public issue tracker, where the source and the change can be reviewed together.
          </p>
        </div>
      </section>
      <section className={styles.body}>
        <div className={`container ${styles.contactGrid}`}>
          <a className={styles.contactCard} href={ISSUES_URL} target="_blank" rel="noreferrer">
            <span className="eyebrow">Data corrections</span>
            <h2>Open a correction issue</h2>
            <p>Include the FootyCompass page URL, the claim you believe is wrong, and a reliable source. If the source is Wikidata, link to the statement or entity.</p>
            <span className={styles.contactCta}>Open GitHub issues ↗</span>
          </a>
          <a className={styles.contactCard} href={ISSUES_URL} target="_blank" rel="noreferrer">
            <span className="eyebrow">Editorial</span>
            <h2>Suggest a guide or a source</h2>
            <p>We are interested in substantive club history, supporter culture and beginner explainers. A suggestion should include a specific angle and a source, not a request for generic coverage.</p>
            <span className={styles.contactCta}>Suggest an article ↗</span>
          </a>
          <a className={styles.contactCard} href={ISSUES_URL} target="_blank" rel="noreferrer">
            <span className="eyebrow">Product</span>
            <h2>Report a broken interaction</h2>
            <p>Tell us the page, the device, the browser and what you expected to happen. Screenshots help. For game errors, include the puzzle date and the answer you tried.</p>
            <span className={styles.contactCta}>Report a bug ↗</span>
          </a>
        </div>
        <div className={`container ${styles.contactNote}`}>
          <h2>What we cannot do</h2>
          <p>
            We cannot provide live scores, official club media, player contact details, tickets or commercial licences. We are not affiliated with any club, league or federation. We do not accept payment to change a factual record; corrections are judged on evidence.
          </p>
          <p>
            Response times vary because this is an independent project. A correction with a clear source is much easier to act on than a general complaint.
          </p>
        </div>
      </section>
    </>
  );
}
