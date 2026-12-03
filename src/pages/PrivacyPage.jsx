import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import styles from '../styles/static.module.css';

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy"
        description="How FootyCompass handles data: no accounts, no ad trackers, local browser storage for games and tools, and self-hosted fonts."
        path="/privacy"
      />
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Privacy' }]} />
          <span className="eyebrow">Privacy</span>
          <h1>A short policy for a simple site.</h1>
          <p className={styles.lede}>Effective 3 December 2026. FootyCompass does not require an account, does not run advertising trackers, and keeps game and tool state in your browser.</p>
        </div>
      </section>
      <section className={styles.body}>
        <div className={`container ${styles.legalGrid}`}>
          <article className={`${styles.prose} ${styles.article}`}>
            <h2>What we store</h2>
            <p>
              FootyCompass uses your browser’s local storage for a small number of product features: daily challenge completion and streaks, recent-game memory, saved starting XIs and saved dream teams. This information stays on your device. It is not sent to a FootyCompass server, and we do not have an account system that could associate it with you.
            </p>
            <p>
              The keys used by the current build begin with <code>footycompass.</code>. You can clear them at any time through your browser’s site-data settings. Clearing them removes local progress and saved lineups.
            </p>

            <h2>What we do not do</h2>
            <ul>
              <li>We do not set advertising or analytics cookies in the current build.</li>
              <li>We do not use third-party font requests; the fonts are served from this domain.</li>
              <li>We do not ask for your name, email address or payment details.</li>
              <li>We do not sell personal information.</li>
              <li>We do not run cross-site behavioural tracking.</li>
            </ul>

            <h2>Hosting and technical logs</h2>
            <p>
              Like any website, the hosting provider may process standard technical information such as your IP address, browser type and requested URL in order to deliver the site and protect it from abuse. Those logs are controlled by the hosting provider and are not used by FootyCompass to build user profiles.
            </p>

            <h2>Advertising, if it is introduced</h2>
            <p>
              FootyCompass may introduce advertising in the future. If it does, non-essential advertising cookies or similar technologies will require an appropriate consent mechanism before they are set, and this policy will be updated with the provider, purpose and choices. The current build does not include an ad network.
            </p>

            <h2>External links</h2>
            <p>
              Profiles link to Wikidata and Wikipedia for provenance and further reading. Those sites have their own privacy policies. Clicking an external link takes you to a service we do not control.
            </p>

            <h2>Children</h2>
            <p>
              FootyCompass is a general-audience football site. It is not directed at children under 13, and we do not knowingly collect personal information from children.
            </p>

            <h2>Questions</h2>
            <p>
              Privacy questions can be raised through the <a href="https://github.com/joedesmos-co/FootyCompass/issues" target="_blank" rel="noreferrer">public issue tracker</a>. Do not include sensitive personal information in a public issue.
            </p>
          </article>
          <aside className={styles.aside}>
            <div className={styles.asideBlock}>
              <span className="eyebrow">Local storage keys</span>
              <ul className={styles.factList}>
                <li><span>Daily challenge</span><strong>footycompass.daily.v1</strong></li>
                <li><span>Daily streak</span><strong>footycompass.daily-streak.v1</strong></li>
                <li><span>Career Guess memory</span><strong>footycompass.career-recent.v1</strong></li>
                <li><span>Career Guess streak</span><strong>footycompass.career-streak.v1</strong></li>
                <li><span>Mystery memory</span><strong>footycompass.mystery-recent.v1</strong></li>
                <li><span>Mystery streak</span><strong>footycompass.mystery-streak.v1</strong></li>
                <li><span>Starting XI</span><strong>footycompass.xi.v1</strong></li>
                <li><span>Dream team</span><strong>footycompass.dream-team.v1</strong></li>
              </ul>
            </div>
            <div className={styles.asideBlock}>
              <span className="eyebrow">Status</span>
              <p className={styles.asideCopy}>No accounts. No ad trackers. No newsletter. No server-side game profile.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
