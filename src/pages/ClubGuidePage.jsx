import { Link, useParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import ArticleLayout from '../components/learn/ArticleLayout.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { getClubGuide, clubGuides } from '../content/articles.js';
import { analysisFor } from '../content/analysis.js';
import { getClub, hasClubProfile } from '../lib/football.js';
import { getClubMasteryClubs } from '../lib/games.js';
import styles from '../styles/learn.module.css';

export default function ClubGuidePage() {
  const { slug } = useParams();
  const guide = clubGuides.find((item) => item.slug === slug) || getClubGuide(slug);
  if (!guide) return <NotFoundPage />;
  const club = getClub(guide.clubId);
  const analysis = analysisFor(guide.kind, guide.slug);
  const enrichedGuide = analysis ? { ...guide, sections: [...guide.sections, { heading: analysis.heading, paragraphs: analysis.paragraphs }] } : guide;
  const mastery = getClubMasteryClubs().some((item) => item.id === guide.clubId);

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.dek,
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    author: { '@type': 'Organization', name: 'FootyCompass' },
    publisher: { '@type': 'Organization', name: 'FootyCompass' },
    mainEntityOfPage: `https://footycompass.com${guide.href}`,
    about: club ? { '@type': 'SportsTeam', name: club.name } : undefined,
    citation: guide.sources.map((source) => source.url),
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://footycompass.com/' },
      { '@type': 'ListItem', position: 2, name: 'Learn', item: 'https://footycompass.com/learn' },
      { '@type': 'ListItem', position: 3, name: 'Club guides', item: 'https://footycompass.com/learn/club-guides' },
      { '@type': 'ListItem', position: 4, name: guide.title, item: `https://footycompass.com${guide.href}` },
    ],
  };

  return (
    <>
      <Seo title={guide.title} description={guide.dek} path={guide.href} type="article" jsonLd={[articleLd, breadcrumbLd]} />
      <ArticleLayout
        article={enrichedGuide}
        breadcrumbs={[{ label: 'Learn', href: '/learn' }, { label: 'Club guides', href: '/learn/club-guides' }, { label: club?.name || guide.title }]}
        mark={club ? <ClubMark club={club} size={170} /> : null}
        asideTop={(
          <div className={styles.sideBlock}>
            <span className="eyebrow">The club</span>
            {club ? (
              <>
                <div className={styles.asideClub}>
                  <ClubMark club={club} size={54} />
                  <div>
                    <strong>{club.name}</strong>
                    <span>{[club.leagueName, club.city].filter(Boolean).join(' · ')}</span>
                  </div>
                </div>
                {hasClubProfile(club) ? <Link to={`/clubs/${club.id}`} className={styles.asideCta}>Open club profile →</Link> : null}
                <div className={styles.asideLinks}>
                  {mastery ? <Link to={`/play/club-mastery?club=${club.id}`}>Play Club Mastery →</Link> : null}
                  <Link to={`/tools/xi-builder?club=${club.id}`}>Build a {club.name} XI →</Link>
                  <Link to="/explore/players">Browse players →</Link>
                </div>
              </>
            ) : <p className={styles.sideCopy}>Club profile not available in the current archive.</p>}
          </div>
        )}
        bottom={(
          <div className={styles.articleCtaBlock}>
            <span className="eyebrow">Follow the thread</span>
            <h2>From the story to the data.</h2>
            <p>Use the club profile for the sourced record, the player directory for careers, and the games to test what you have learned.</p>
            <div className={styles.ctaLinks}>
              {hasClubProfile(club) ? <Link to={`/clubs/${club.id}`}>Club profile →</Link> : null}
              <Link to="/explore/players">Player directory →</Link>
              {mastery && club ? <Link to={`/play/club-mastery?club=${club.id}`}>Club Mastery →</Link> : null}
              <Link to="/learn/club-guides">All club guides →</Link>
            </div>
          </div>
        )}
      />
    </>
  );
}
