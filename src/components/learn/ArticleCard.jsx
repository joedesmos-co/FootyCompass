import { Link } from 'react-router-dom';
import styles from '../../styles/learn.module.css';

export default function ArticleCard({ article, feature = false, mark = null }) {
  if (!article) return null;
  return (
    <Link to={article.href} className={`${styles.articleCard} ${feature ? styles.articleCardFeature : ''}`}>
      <div className={styles.articleCardTop}>
        <span>{article.category}</span>
        <span>{article.readingTime} min read</span>
      </div>
      {mark}
      <h3>{article.title}</h3>
      <p>{article.dek}</p>
      <span className={styles.articleCardCta}>Read the piece →</span>
    </Link>
  );
}
