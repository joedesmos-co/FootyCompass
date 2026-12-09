import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import styles from '../styles/static.module.css';

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms of use"
        description="Terms for using FootyCompass: informational content, sourced data, intellectual property, acceptable use and limitations."
        path="/terms"
      />
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Terms' }]} />
          <span className="eyebrow">Terms</span>
          <h1>Use the site. Check the source. Do not misrepresent it.</h1>
          <p className={styles.lede}>Effective 3 December 2026. These terms cover the FootyCompass website and its original content. They are written to be readable, not to hide behind legal fog.</p>
        </div>
      </section>
      <section className={styles.body}>
        <div className={`container ${styles.legalGrid}`}>
          <article className={`${styles.prose} ${styles.article}`}>
            <h2>Informational and entertainment use</h2>
            <p>
              FootyCompass is an independent football discovery site. The content is provided for general information and enjoyment. It is not official club or league information, a live results service, betting advice, financial advice or a scouting report.
            </p>

            <h2>Accuracy and freshness</h2>
            <p>
              We work from open data and listed sources, but we cannot guarantee that every record is complete, current or error-free. Career spells are snapshots of the source at the retrieval date. A player’s last recorded club is not a claim about their current registration. Honours and awards may be incomplete.
            </p>
            <p>
              If you rely on a fact for a decision that matters, verify it against the linked source or the relevant official body. If you find an error, <a href="https://github.com/joedesmos-co/FootyCompass/issues" target="_blank" rel="noreferrer">report it</a>.
            </p>

            <h2>Trademarks and third-party rights</h2>
            <p>
              Club names, competition names, nicknames and associated trademarks belong to their respective owners. FootyCompass is not affiliated with, endorsed by or sponsored by any club, league, federation or player. The visual marks on this site are original typographic graphics, not official crests. Player portraits are licence-checked Wikimedia Commons images credited on the profile; personality rights remain with the subjects. No official club crests are used.
            </p>

            <h2>Our content</h2>
            <p>
              The site’s original editorial copy, design, code and original graphics are the work of the FootyCompass project. You may link to the site and quote short passages with attribution. You may not republish substantial portions, scrape the site at scale, or present FootyCompass content as official club or league material without permission.
            </p>
            <p>
              Data retrieved from Wikidata is available under CC0. Wikipedia links are provided for further reading under CC BY-SA; no Wikipedia article text is reproduced here.
            </p>

            <h2>Advertising</h2>
            <p>
              FootyCompass has integrated Google AdSense using publisher ID <code>ca-pub-8017727208750483</code>. Ad units and automatic placements are disabled pending site review and consent configuration. Advertising, when enabled, does not change factual records or give advertisers approval over editorial content. Sponsored content, if ever introduced, will be labelled separately.
            </p>
            <p>
              Do not click advertisements repeatedly, use automated tools to generate impressions or attempt to manipulate advertising measurement. Advertising choices and consent are described in the <Link to="/privacy">privacy policy</Link>.
            </p>

            <h2>Acceptable use</h2>
            <ul>
              <li>Do not attempt to disrupt, overload or gain unauthorised access to the site or its infrastructure.</li>
              <li>Do not use the site to harass, impersonate or mislead.</li>
              <li>Do not remove attribution when quoting or reusing content.</li>
              <li>Do not use automated tools to extract the site at a scale that degrades service for others.</li>
              <li>Do not generate artificial advertising impressions, clicks or traffic.</li>
            </ul>

            <h2>External links</h2>
            <p>
              The site links to Wikidata, Wikipedia, GitHub and other external resources. We do not control those services and are not responsible for their content, availability or terms.
            </p>

            <h2>Changes and liability</h2>
            <p>
              We may update, correct or remove content and features at any time. To the extent permitted by law, FootyCompass is provided “as is” without warranties, and the project is not liable for losses arising from reliance on the content. Nothing in these terms excludes liability that cannot be excluded by law.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about these terms can be raised through the <a href="https://github.com/joedesmos-co/FootyCompass/issues" target="_blank" rel="noreferrer">public issue tracker</a>.
            </p>
          </article>
          <aside className={styles.aside}>
            <div className={styles.asideBlock}>
              <span className="eyebrow">The short version</span>
              <p className={styles.asideCopy}>Informational site. Sourced but not official. Check important facts. Do not republish substantial content or scrape at scale. Club marks belong to their owners; our marks are original.</p>
            </div>
            <div className={styles.asideBlock}>
              <span className="eyebrow">Related</span>
              <div className={styles.asideLinks}>
                <a href="https://github.com/joedesmos-co/FootyCompass/issues" target="_blank" rel="noreferrer">Report an issue ↗</a>
                <a href="https://www.wikidata.org/wiki/Wikidata:Licensing" target="_blank" rel="noreferrer">Wikidata licensing ↗</a>
                <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0 ↗</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
