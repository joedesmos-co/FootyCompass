import { Link } from 'react-router-dom';
import Breadcrumbs from '../ui/Breadcrumbs.jsx';
import Badge from '../ui/Badge.jsx';
import PlayerRow from '../ui/PlayerRow.jsx';
import ClubRow from '../ui/ClubRow.jsx';
import { getClub, getPlayer, hasClubProfile } from '../../lib/football.js';
import styles from '../../styles/learn.module.css';

const TONES = {
  red: '#c8102e',
  blue: '#0057a6',
  gold: '#d9c36a',
  clay: '#e77450',
  lime: '#c4fa62',
  orange: '#e88c3a',
};

export default function ArticleLayout({ article, breadcrumbs, mark, asideTop, bottom }) {
  const relatedPlayers = (article.relatedPlayerIds || []).map(getPlayer).filter(Boolean).slice(0, 8);
  const relatedClubs = (article.relatedClubIds || []).map(getClub).filter(Boolean).slice(0, 6);
  const tone = TONES[article.tone] || TONES.lime;

  return (
    <div className={styles.articlePage} style={{ '--article-tone': tone }}>
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
        <header className={styles.articleHero}>
          <div className={styles.articleHeroCopy}>
            <div className={styles.articleBadges}>
              <Badge tone="outline">{article.category}</Badge>
              <span>{article.readingTime} min read</span>
              <span>Updated 29 Nov 2026</span>
            </div>
            <h1 className={styles.articleTitle}>{article.title}</h1>
            <p className={styles.articleDek}>{article.dek}</p>
          </div>
          {mark ? <div className={styles.articleMark}>{mark}</div> : null}
        </header>

        <div className={styles.articleLayout}>
          <article className={styles.articleBody}>
            {article.sections.map((section, index) => (
              <section key={section.heading} id={`section-${index}`} className={styles.articleSection}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>)}
              </section>
            ))}
            {bottom}
            <div className={styles.articleSources} id="sources">
              <span className="eyebrow">Sources</span>
              <h2>What this piece is built on.</h2>
              <ol>
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>
                  </li>
                ))}
              </ol>
              <p className={styles.sourceNote}>FootyCompass editorial is original. Facts are checked against these sources; data links point to the shared dataset. Spotted an error? <Link to="/contact">Send a correction</Link>.</p>
            </div>
          </article>

          <aside className={styles.articleSide}>
            {asideTop}
            <div className={styles.sideBlock}>
              <span className="eyebrow">On this page</span>
              <ol className={styles.toc}>
                {article.sections.map((section, index) => (
                  <li key={section.heading}><a href={`#section-${index}`}>{section.heading}</a></li>
                ))}
                <li><a href="#sources">Sources</a></li>
              </ol>
            </div>

            {relatedPlayers.length ? (
              <div className={styles.sideBlock}>
                <span className="eyebrow">Players in this story</span>
                <div className={styles.sideRows}>
                  {relatedPlayers.map((player) => <PlayerRow key={player.id} player={player} compact />)}
                </div>
              </div>
            ) : null}

            {relatedClubs.length ? (
              <div className={styles.sideBlock}>
                <span className="eyebrow">Clubs in this story</span>
                <div className={styles.sideRows}>
                  {relatedClubs.map((club) => (hasClubProfile(club) ? <ClubRow key={club.id} club={club} compact /> : <div key={club.id} className={styles.clubText}>{club.name}</div>))}
                </div>
              </div>
            ) : null}

            <div className={styles.sideBlock}>
              <span className="eyebrow">Trust</span>
              <p className={styles.sideCopy}>This article is part of the FootyCompass editorial library. It has a specific angle, a source list and a visible correction route.</p>
              <div className={styles.sideLinks}>
                <Link to="/sources">Data sources →</Link>
                <Link to="/editorial">Editorial standards →</Link>
                <Link to="/contact">Corrections →</Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
