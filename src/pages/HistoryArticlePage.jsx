import { Link, useParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import ArticleLayout from '../components/learn/ArticleLayout.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import { historyFeatures } from '../content/articles.js';
import { analysisFor } from '../content/analysis.js';
import styles from '../styles/learn.module.css';

export default function HistoryArticlePage() {
  const { slug } = useParams();
  const article = historyFeatures.find((item) => item.slug === slug);
  if (!article) return <NotFoundPage />;
  const index = historyFeatures.indexOf(article) + 1;
  const analysis = analysisFor(article.kind, article.slug);
  const enrichedArticle = analysis ? { ...article, sections: [...article.sections, { heading: analysis.heading, paragraphs: analysis.paragraphs }] } : article;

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
      { '@type': 'ListItem', position: 3, name: 'History & legends', item: 'https://footycompass.com/learn/history' },
      { '@type': 'ListItem', position: 4, name: article.title, item: `https://footycompass.com${article.href}` },
    ],
  };

  return (
    <>
      <Seo title={article.title} description={article.dek} path={article.href} type="article" jsonLd={[articleLd, breadcrumbLd]} />
      <ArticleLayout
        article={enrichedArticle}
        breadcrumbs={[{ label: 'Learn', href: '/learn' }, { label: 'History & legends', href: '/learn/history' }, { label: article.title }]}
        mark={<div className={styles.articleStamp}><strong>{String(index).padStart(2, '0')}</strong><span>History / FootyCompass</span></div>}
        asideTop={(
          <div className={styles.sideBlock}>
            <span className="eyebrow">Take it further</span>
            <h2 className={styles.asideTitle}>Ideas connect to careers.</h2>
            <p className={styles.sideCopy}>The players and clubs in this feature link back to the sourced dataset. Follow a name, or test the history in the daily challenge.</p>
            <div className={styles.asideLinks}>
              <Link to="/explore/players">Player directory →</Link>
              <Link to="/play/daily">Daily Challenge →</Link>
              <Link to="/learn/club-guides">Club guides →</Link>
            </div>
          </div>
        )}
        bottom={(
          <div className={styles.articleCtaBlock}>
            <span className="eyebrow">Keep reading</span>
            <h2>The next idea.</h2>
            <p>History is a set of connected arguments. Follow another thread, or take the story back to the data.</p>
            <div className={styles.ctaLinks}>
              <Link to="/learn/history">All history features →</Link>
              <Link to="/learn/club-guides">Club guides →</Link>
              <Link to="/explore/clubs">Club profiles →</Link>
            </div>
          </div>
        )}
      />
    </>
  );
}
