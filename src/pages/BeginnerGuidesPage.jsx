import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import { beginnerGuides } from '../content/articles.js';
import styles from '../styles/learn.module.css';

export default function BeginnerGuidesPage() {
  return (
    <>
      <Seo
        title="Beginner football guides — positions, rules, tactics and transfers"
        description="Plain-language football guides: positions, formations, offside, transfer windows, the Champions League format, xG, choosing a club and the vocabulary you need."
        path="/learn/beginners"
      />
      <section className={styles.hubHero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Learn', href: '/learn' }, { label: 'Beginner guides' }]} />
          <span className="eyebrow">Learn / beginner guides</span>
          <h1 className={styles.hubTitle}>Football makes sense. It just needs a guide.</h1>
          <p className={styles.hubLede}>
            No question is too basic. These guides explain the rules, roles, competitions and language of football in approachable language, without dumbing the game down.
          </p>
        </div>
      </section>
      <section className={styles.featuredSection}>
        <div className="container">
          <div className={styles.featuredGrid}>
            {beginnerGuides.map((article, index) => (
              <Link key={article.slug} to={article.href} className={`${styles.articleCard} ${index === 0 ? styles.articleCardFeature : ''}`}>
                <div className={styles.articleCardTop}>
                  <span>{String(index + 1).padStart(2, '0')} · {article.category}</span>
                  <span>{article.readingTime} min read</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.dek}</p>
                <span className={styles.articleCardCta}>Read the guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
