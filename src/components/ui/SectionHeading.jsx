import { Link } from 'react-router-dom';
import { Arrow } from './Button.jsx';
import styles from '../../styles/ui.module.css';

export default function SectionHeading({ eyebrow, title, description, action, actionHref, tone = 'dark', align = 'left', id }) {
  return (
    <div className={`${styles.sectionHead} ${styles[`sectionHead_${tone}`] || ''} ${align === 'center' ? styles.sectionHeadCenter : ''}`}>
      <div className={styles.sectionHeadCopy}>
        {eyebrow ? <span className={`eyebrow ${tone === 'light' ? styles.eyebrowLight : ''}`}>{eyebrow}</span> : null}
        <h2 className={`${styles.sectionTitle} display`} id={id}>
          {title}
        </h2>
        {description ? <p className={styles.sectionDesc}>{description}</p> : null}
      </div>
      {action && actionHref ? (
        <Link to={actionHref} className={styles.sectionAction}>
          <span>{action}</span>
          <Arrow />
        </Link>
      ) : null}
      {action && !actionHref ? <div className={styles.sectionAction}>{action}</div> : null}
    </div>
  );
}
