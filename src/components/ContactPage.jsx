import { SITE_NAME } from '../utils/brand';
import Seo from './Seo';

export default function ContactPage() {
  return (
    <article className="trust-page contact-page">
      <Seo
        title={`Contact — ${SITE_NAME}`}
        description="Contact FootyCompass with feedback, corrections, or data questions."
        path="/contact"
      />
      <p className="eyebrow">Contact</p>
      <h1>Get in touch</h1>
      <p className="muted">
        FootyCompass welcomes feedback, factual corrections, and questions about how football data is
        presented. We review reports and update content when verified information is available.
      </p>

      <section className="policy-section">
        <h2>Email</h2>
        <p>
          <a href="mailto:joedesmos.co@gmail.com?subject=FootyCompass%20feedback">
            joedesmos.co@gmail.com
          </a>
        </p>
      </section>

      <section className="policy-section">
        <h2>What to include</h2>
        <ul>
          <li>The page URL or entity name (player, club, or league).</li>
          <li>A clear description of the issue or correction.</li>
          <li>A reliable source if you are reporting a factual error.</li>
        </ul>
      </section>

      <section className="policy-section">
        <h2>Corrections and limitations</h2>
        <p>
          Football information can change quickly. We prioritize accuracy, but some profiles may be
          incomplete or out of date. Corrections are handled on a best-effort basis and we avoid
          publishing unsupported claims.
        </p>
      </section>
    </article>
  );
}
