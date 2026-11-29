import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import { clubGuides } from '../content/articles.js';
import { getClub } from '../lib/football.js';
import styles from '../styles/learn.module.css';

export default function ClubGuidesPage() {
  return (
    <>
      <Seo
        title="Club guides — history, culture and identity"
        description="Original guides to football clubs: identity, history, ground, honours, legends, rivalries and matchday culture, linked to sourced club and player profiles."
        path="/learn/club-guides"
      />
      <section className={styles.hubHero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Learn', href: '/learn' }, { label: 'Club guides' }]} />
          <span className="eyebrow">Learn / club guides</span>
          <h1 className={styles.hubTitle}>A club is more than a badge.</h1>
          <p className={styles.hubLede}>
            Ten substantial guides to clubs that shaped the game. Each one covers identity, history, ground, honours, legends, rivalries and matchday culture, with links to the players and data behind the story.
          </p>
        </div>
      </section>
      <section className={styles.guideSection}>
        <div className="container">
          <div className={styles.guideGrid}>
            {clubGuides.map((guide) => {
              const club = getClub(guide.clubId);
              return (
                <Link key={guide.slug} to={guide.href} className={styles.guideCard}>
                  <div className={styles.guideCardTop}>
                    <ClubMark club={club || { name: guide.title }} size={48} />
                    <span>{guide.readingTime} min read</span>
                  </div>
                  <h3>{guide.title}</h3>
                  <p>{guide.dek}</p>
                  <span className={styles.guideCardCta}>Read the guide →</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
