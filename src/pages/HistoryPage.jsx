import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import { historyFeatures } from '../content/articles.js';
import styles from '../styles/learn.module.css';

export default function HistoryPage() {
  return (
    <>
      <Seo
        title="Football history and legends — ideas that shaped the game"
        description="Original football history features on Total Football, El Clásico, the European Cup, the number 10, the women’s game and the World Cup."
        path="/learn/history"
      />
      <section className={styles.hubHero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Learn', href: '/learn' }, { label: 'History & legends' }]} />
          <span className="eyebrow">Learn / history & legends</span>
          <h1 className={styles.hubTitle}>The ideas behind the game.</h1>
          <p className={styles.hubLede}>
            Football history is not a list of dates. It is a series of arguments about space, identity, power and beauty. These features take one idea at a time and explain why it still matters.
          </p>
        </div>
      </section>
      <section className={styles.featuredSection}>
        <div className="container">
          <div className={styles.featuredGrid}>
            {historyFeatures.map((article, index) => (
              <Link key={article.slug} to={article.href} className={`${styles.articleCard} ${index === 0 ? styles.articleCardFeature : ''}`}>
                <div className={styles.articleCardTop}>
                  <span>{String(index + 1).padStart(2, '0')} · {article.category}</span>
                  <span>{article.readingTime} min read</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.dek}</p>
                <span className={styles.articleCardCta}>Read the feature →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
