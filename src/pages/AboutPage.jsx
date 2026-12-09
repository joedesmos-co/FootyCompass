import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import CompassMark from '../components/brand/CompassMark.jsx';
import { getDatasetStats } from '../lib/football.js';
import styles from '../styles/static.module.css';

export default function AboutPage() {
  const stats = getDatasetStats();
  return (
    <>
      <Seo
        title="About FootyCompass"
        description="FootyCompass is an independent football discovery project: sourced careers, club guides, games and tools, with transparent data limits."
        path="/about"
      />
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'About' }]} />
          <div className={styles.heroGrid}>
            <div>
              <span className="eyebrow">About</span>
              <h1>Football is bigger than 90 minutes. This site tries to prove it.</h1>
              <p className={styles.lede}>
                FootyCompass is an independent football discovery project. It exists to help supporters learn about players, clubs and the cultures around them — and to enjoy the connections that make the game feel alive.
              </p>
            </div>
            <CompassMark size={150} title={null} />
          </div>
        </div>
      </section>
      <section className={styles.body}>
        <div className={`container ${styles.articleGrid}`}>
          <article className={`${styles.prose} ${styles.article}`}>
            <h2>Why it exists</h2>
            <p>
              Most football sites are built around the next match: fixtures, tables, transfer rumours, reactions. Those things matter, but they are not the whole game. FootyCompass is built around the longer story: where a player came from, which clubs shaped them, who they shared a dressing room with, and what a club means to the people around it.
            </p>
            <p>
              The site has six direct destinations: <strong>Players</strong>, <strong>Clubs</strong>, <strong>Leagues</strong>, <strong>Games</strong>, <strong>Tools</strong> and <strong>Learn</strong>. They share one data foundation, so a fact you see in a game is the same fact you can inspect in a profile.
            </p>

            <h2>What we will not do</h2>
            <p>
              We will not invent a squad, a transfer fee, a statistic or a current-club claim. We use only licensed editorial photography, with attribution recorded in the asset manifest. Official club crests are not used. We will not pad the site with mass-generated articles that say nothing. If the data is thin, the page says so, and the feature is reduced rather than faked.
            </p>
            <p>
              We will also not claim that a shared club makes two players teammates. A connection is computed from dated spells that overlap after both players turned 18. Everything else is labelled as shared history.
            </p>

            <h2>How to read the data</h2>
            <p>
              Player identity, nationality, position, club spells, club and league metadata, awards and competition winners are retrieved from <a href="https://www.wikidata.org/" target="_blank" rel="noreferrer">Wikidata</a>, which publishes its data under CC0. Wikipedia links are provided for further reading; we do not copy article text into the site. Fonts are self-hosted under the SIL Open Font License.
            </p>
            <p>
              Career spells are the statements recorded in Wikidata. An open-ended spell means the source records no end date; it does not prove the player is currently registered at that club. Honours are the records present in the source and may be incomplete. The <Link to="/sources">data sources page</Link> lists the exact scope, retrieval date and known limitations.
            </p>

            <h2>How it is funded</h2>
            <p>
              FootyCompass is an independent project. Google AdSense is integrated on substantial public football pages, but ad units and automatic placements are disabled pending site review and consent configuration. Advertising does not determine which records are published or how clubs and players are described. There are no paid placements in the football data.
            </p>

            <h2>Who made it</h2>
            <p>
              FootyCompass is an independent project. It is not affiliated with any club, league, federation or player. Club and competition names are used for identification; the visual marks on the site are original FootyCompass graphics, not official crests.
            </p>

            <h2>Corrections</h2>
            <p>
              If something is wrong, tell us. Include the page, the claim and a reliable source. We review corrections before changing the public record. The <Link to="/contact">contact page</Link> explains the process.
            </p>
          </article>
          <aside className={styles.aside}>
            <div className={styles.asideBlock}>
              <span className="eyebrow">At a glance</span>
              <ul className={styles.factList}>
                <li><span>Players</span><strong>{stats.players}</strong></li>
                <li><span>Club profiles</span><strong>{stats.clubs}</strong></li>
                <li><span>Leagues</span><strong>{stats.leagues}</strong></li>
                <li><span>Documented spells</span><strong>{stats.spells}</strong></li>
                <li><span>Data retrieved</span><strong>{stats.sourcedAt}</strong></li>
              </ul>
            </div>
            <div className={styles.asideBlock}>
              <span className="eyebrow">Read next</span>
              <div className={styles.asideLinks}>
                <Link to="/sources">Data sources & licences →</Link>
                <Link to="/editorial">Editorial standards →</Link>
                <Link to="/privacy">Privacy →</Link>
                <Link to="/terms">Terms →</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
