import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import styles from '../styles/static.module.css';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found" description="This FootyCompass page does not exist. Return to Explore, Play, Tools or Learn." noindex />
      <section className={styles.notFound}>
        <div className={`container ${styles.notFoundInner}`}>
          <span className={styles.notFoundCode}>404</span>
          <span className="eyebrow">Off the pitch</span>
          <h1>This page is not in the dataset.</h1>
          <p>The link may be old, mistyped, or point to an entity we do not cover. Try one of the four destinations instead.</p>
          <div className={styles.notFoundLinks}>
            <Link to="/explore">Explore →</Link>
            <Link to="/play">Play →</Link>
            <Link to="/tools">Tools →</Link>
            <Link to="/learn">Learn →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
