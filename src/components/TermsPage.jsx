import { Link } from 'react-router-dom';
import { SITE_NAME } from '../utils/brand';
import Seo from './Seo';

export default function TermsPage() {
  return (
    <article className="trust-page terms-page">
      <Seo
        title={`Terms — ${SITE_NAME}`}
        description="Terms of use for FootyCompass."
        path="/terms"
      />
      <p className="eyebrow">Terms</p>
      <h1>Terms of use</h1>
      <p className="muted">
        By using {SITE_NAME}, you agree to these terms. The site is provided for football discovery,
        learning, and entertainment.
      </p>

      <section className="policy-section">
        <h2>Content accuracy</h2>
        <p>
          We work to present accurate, useful information, but {SITE_NAME} does not guarantee that all
          player, club, league, or quiz content is complete, current, or error-free. Football squads,
          competitions, and records change over time. Do not rely on the site as an official source for
          betting, contracts, medical information, or legal decisions.
        </p>
      </section>

      <section className="policy-section">
        <h2>Acceptable use</h2>
        <p>
          You may browse and use the site for personal, non-abusive purposes. Do not attempt to disrupt
          the service, scrape at harmful scale, or misrepresent {SITE_NAME} content as official data
          without appropriate attribution and rights.
        </p>
      </section>

      <section className="policy-section">
        <h2>Intellectual property and attribution</h2>
        <p>
          Site design, original editorial presentation, and quiz experiences are part of {SITE_NAME}.
          Football facts may be derived from multiple sources and reviewed editorially; third-party
          names, logos, and trademarks belong to their respective owners. Where licensed imagery is not
          available, we use typographic or neutral placeholders.
        </p>
      </section>

      <section className="policy-section">
        <h2>Privacy and advertising</h2>
        <p>
          See our <Link to="/privacy">Privacy page</Link> for information about local storage and
          third-party services. Advertising, if present, does not imply endorsement.
        </p>
      </section>

      <section className="policy-section">
        <h2>Contact</h2>
        <p>
          Questions or correction requests can be sent via the <Link to="/contact">Contact page</Link>.
        </p>
      </section>

      <p className="muted">
        <small>Last updated: 2026-11-06. Terms may change as the product evolves.</small>
      </p>
    </article>
  );
}
