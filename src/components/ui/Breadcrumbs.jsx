import { Link } from 'react-router-dom';
import styles from '../../styles/ui.module.css';

export default function Breadcrumbs({ items = [] }) {
  if (!items.length) return null;
  return (
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
      <ol>
        <li>
          <Link to="/">Home</Link>
        </li>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} aria-current={last ? 'page' : undefined}>
              {last || !item.href ? <span>{item.label}</span> : <Link to={item.href}>{item.label}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
