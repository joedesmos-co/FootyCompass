import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import ArticleCard from '../components/learn/ArticleCard.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import { beginnerGuides, clubGuides, historyFeatures } from '../content/articles.js';
import { getClub } from '../lib/football.js';
import styles from '../styles/learn.module.css';

const TRACKS = [
  {
    number: '01',
    title: 'Club guides',
    copy: 'Identity, history, ground, honours, legends, rivalries and matchday culture. Written for someone who wants to understand a club, not just read a table.',
    links: [{ label: 'All club guides', to: '/learn/club-guides' }, { label: 'Arsenal', to: '/learn/club-guides/arsenal' }, { label: 'Boca Juniors', to: '/learn/club-guides/boca-juniors' }],
  },
  {
    number: '02',
    title: 'History & legends',
    copy: 'The ideas and rivalries that shaped the game: Total Football, El Clásico, the European Cup, the number 10, the women’s game and the World Cup.',
    links: [{ label: 'All history', to: '/learn/history' }, { label: 'Total Football', to: '/learn/history/total-football' }, { label: 'El Clásico', to: '/learn/history/el-clasico' }],
  },
  {
    number: '03',
    title: 'Beginner guides',
    copy: 'Positions, formations, offside, transfers and statistics in plain language. No condescension, no jargon wall, no generic filler.',
    links: [{ label: 'All beginner guides', to: '/learn/beginners' }, { label: 'Positions', to: '/learn/beginners/positions' }, { label: 'Offside', to: '/learn/beginners/offside' }],
  },
];

export default function LearnPage() {
  const featuredGuide = clubGuides[0];
  const featuredHistory = historyFeatures[0];
  const featuredBeginner = beginnerGuides[0];

  return (
    <>
      <Seo
        title="Learn football — club guides, history and beginner explainers"
        description="Original football guides that explain clubs, history and the basics of the game. Specific angles, visible sources and links into the FootyCompass dataset."
        path="/learn"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Learn football — FootyCompass',
          description: 'Club guides, football history and beginner explainers.',
          url: 'https://footycompass.com/learn',
        }}
      />
      <section className={styles.hubHero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Learn' }]} />
          <span className="eyebrow">Learn / the editorial library</span>
          <h1 className={styles.hubTitle}>Learn the game, not just the results.</h1>
          <p className={styles.hubLede}>
            Football is easier to enjoy when you understand what you are watching. These guides explain clubs, history and the basics of the game — with a specific angle, a source list and links into the profiles.
          </p>
        </div>
      </section>

      <section className={styles.trackSection}>
        <div className="container">
          <div className={styles.trackGrid}>
            {TRACKS.map((track) => (
              <div key={track.number} className={styles.trackCard}>
                <span className={styles.trackNumber}>{track.number}</span>
                <h2>{track.title}</h2>
                <p>{track.copy}</p>
                <div className={styles.trackLinks}>
                  {track.links.map((link) => <Link key={link.to} to={link.to}>{link.label} →</Link>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.featuredSection}>
        <div className="container">
          <div className={styles.guideCardTop} style={{ marginBottom: '1.2rem' }}>
            <div>
              <span className="eyebrow">Featured</span>
              <h2 style={{ marginTop: '0.6rem', fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)', letterSpacing: '-0.045em' }}>Start with one good story.</h2>
            </div>
            <Link to="/learn/club-guides" className={styles.guideCardCta}>All guides →</Link>
          </div>
          <div className={styles.featuredGrid}>
            <ArticleCard article={featuredGuide} feature mark={<ClubMark club={getClub(featuredGuide.clubId) || { name: 'Arsenal' }} size={64} />} />
            <ArticleCard article={featuredHistory} />
            <ArticleCard article={featuredBeginner} />
          </div>
        </div>
      </section>

      <section className={styles.guideSection}>
        <div className="container">
          <div className={styles.guideCardTop} style={{ marginBottom: '1.2rem' }}>
            <div>
              <span className="eyebrow">Club guides</span>
              <h2 style={{ marginTop: '0.6rem', fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)', letterSpacing: '-0.045em' }}>Understand the badge.</h2>
            </div>
            <Link to="/learn/club-guides" className={styles.guideCardCta}>All {clubGuides.length} guides →</Link>
          </div>
          <div className={styles.guideGrid}>
            {clubGuides.slice(0, 6).map((guide) => {
              const club = getClub(guide.clubId);
              return (
                <Link key={guide.slug} to={guide.href} className={styles.guideCard}>
                  <div className={styles.guideCardTop}>
                    <ClubMark club={club || { name: guide.title }} size={44} />
                    <span>{guide.readingTime} min</span>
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

      <section className={styles.learnFoot}>
        <div className={`container ${styles.learnFootGrid}`}>
          <div>
            <span className="eyebrow">Editorial standards</span>
            <h2>Researched, sourced, correctable.</h2>
            <p>No mass-generated club pages. No fake quotes. No keyword stuffing. Each article is original, tied to a source list and connected to the profiles it discusses.</p>
          </div>
          <div className={styles.learnFootLinks}>
            <Link to="/editorial">Editorial standards →</Link>
            <Link to="/sources">Data sources →</Link>
            <Link to="/contact">Corrections →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
