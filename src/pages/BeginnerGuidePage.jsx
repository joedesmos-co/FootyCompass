import { Link, useParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import ArticleLayout from '../components/learn/ArticleLayout.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { beginnerGuides } from '../content/articles.js';
import styles from '../styles/learn.module.css';

export default function BeginnerGuidePage() {
  const { slug } = useParams();
  const article = beginnerGuides.find((item) => item.slug === slug);
  if (!article) return <NotFoundPage />;
  const index = beginnerGuides.indexOf(article) + 1;

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.dek,
    datePublished: '2026-11-29',
    dateModified: '2026-11-29',
    author: { '@type': 'Organization', name: 'FootyCompass' },
    publisher: { '@type': 'Organization', name: 'FootyCompass' },
    mainEntityOfPage: `https://footycompass.com${article.href}`,
    citation: article.sources.map((source) => source.url),
  };
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://footycompass.com/' },
      { '@type': 'ListItem', position: 2, name: 'Learn', item: 'https://footycompass.com/learn' },
      { '@type': 'ListItem', position: 3, name: 'Beginner guides', item: 'https://footycompass.com/learn/beginners' },
      { '@type': 'ListItem', position: 4, name: article.title, item: `https://footycompass.com${article.href}` },
    ],
  };

  return (
    <>
      <Seo title={article.title} description={article.dek} path={article.href} type="article" jsonLd={[articleLd, breadcrumbLd]} />
      <ArticleLayout
        article={article}
        breadcrumbs={[{ label: 'Learn', href: '/learn' }, { label: 'Beginner guides', href: '/learn/beginners' }, { label: article.title }]}
        mark={<div className={styles.articleStamp}><strong>{String(index).padStart(2, '0')}</strong><span>Beginner / FootyCompass</span></div>}
        asideTop={(
          <div className={styles.sideBlock}>
            <span className="eyebrow">Put it into practice</span>
            <h2 className={styles.asideTitle}>Reading is better with a pitch.</h2>
            <p className={styles.sideCopy}>Use the builder to see a formation, or test your recall in one of the sourced games.</p>
            <div className={styles.asideLinks}>
              <Link to="/tools/xi-builder">Build a Starting XI →</Link>
              <Link to="/play/club-mastery">Club Mastery →</Link>
              <Link to="/play/daily">Daily Challenge →</Link>
            </div>
          </div>
        )}
        bottom={(
          <div className={styles.articleCtaBlock}>
            <span className="eyebrow">Keep learning</span>
            <h2>The next question.</h2>
            <p>Start with a position, a rule or a competition. The rest of the game opens up from there.</p>
            <div className={styles.ctaLinks}>
              <Link to="/learn/beginners">All beginner guides →</Link>
              <Link to="/learn/history">History features →</Link>
              <Link to="/explore">Explore the database →</Link>
            </div>
          </div>
        )}
      />
    </>
  );
}
