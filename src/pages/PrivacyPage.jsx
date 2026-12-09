import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import styles from '../styles/static.module.css';

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy"
        description="How FootyCompass handles data: no accounts, local browser storage for games and tools, self-hosted fonts, and Google AdSense advertising with consent controls."
        path="/privacy"
      />
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Privacy' }]} />
          <span className="eyebrow">Privacy</span>
          <h1>A short policy for a simple site.</h1>
          <p className={styles.lede}>Effective 9 December 2026. FootyCompass does not require an account and keeps game and tool state in your browser. Substantial public pages load the Google AdSense script; advertising units are disabled pending site review and consent configuration.</p>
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

            <h2>Advertising</h2>
            <p>
              FootyCompass has integrated Google AdSense using publisher ID <code>ca-pub-8017727208750483</code>. The AdSense script is loaded on substantial public football pages: the homepage, eligible player and club profiles, league pages and original editorial guides. It is not loaded on legal pages, search, games, tools, experimental design-lab screens or thin profiles.
            </p>
            <p>
              Google and its partners may use cookies, web beacons, IP address and device information to serve, measure and personalise advertising. Where personalised advertising is permitted, it may be based on your prior visits to this or other websites. You can control personalised advertising through <a href="https://adssettings.google.com/" target="_blank" rel="noreferrer">Google Ads Settings</a> and learn about industry choices at <a href="https://www.aboutads.info/" target="_blank" rel="noreferrer">aboutads.info</a>.
            </p>
            <p>
              In the European Economic Area, the United Kingdom and Switzerland, non-essential advertising storage requires consent. FootyCompass must configure a Google-certified consent management platform before ads are served in those regions. No consent message has been published yet, and no ad units or automatic ad placements are active in the current build. This page and the consent configuration will be updated before advertising begins.
            </p>
            <p>
              Advertising does not determine editorial records. Advertisers do not review or approve player and club facts. If sponsored editorial content is ever introduced, it will be clearly labelled.
            </p>

            <h2>What we do not do</h2>
            <ul>
              <li>We do not require an account or ask for your name, email address or payment details.</li>
              <li>We do not sell personal information.</li>
              <li>We do not run our own cross-site behavioural tracking.</li>
              <li>We do not use third-party font requests; the fonts are served from this domain.</li>
              <li>We do not load advertising code on games, tools, search, legal pages or experimental screens.</li>
            </ul>

            <h2>Hosting and technical logs</h2>
            <p>
              Like any website, the hosting provider may process standard technical information such as your IP address, browser type and requested URL in order to deliver the site and protect it from abuse. Those logs are controlled by the hosting provider and are not used by FootyCompass to build user profiles.
            </p>

            <h2>Advertising status and consent</h2>
            <p>
              The AdSense script is present for integration and site-review purposes. Ad units, Auto Ads and personalised advertising are disabled until the owner completes the AdSense site review and configures a certified consent message. In regions where consent is required, advertising storage should remain off until the visitor makes a choice through that certified message. FootyCompass does not claim that a consent message is live or that the current configuration satisfies every regional requirement.
            </p>
            <p>
              For Google’s own description of data use, see <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google Privacy &amp; Terms</a> and <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">How Google uses information from sites that use its services</a>.
            </p>

            <h2>Your choices</h2>
            <p>
              You can clear FootyCompass local storage through your browser’s site-data settings. You can control advertising personalisation through Google Ads Settings, and you can use browser privacy controls or a certified consent message where one is available. Blocking the AdSense script may prevent advertising from loading; it does not affect the core football profiles.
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
              <p className={styles.asideCopy}>No accounts. Local game storage only. Google AdSense script on substantial public pages; ad units currently disabled. No newsletter.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
