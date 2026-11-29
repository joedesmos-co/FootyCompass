import { Link } from 'react-router-dom';
import styles from '../../styles/ui.module.css';

function classNames(...parts) {
  return parts.filter(Boolean).join(' ');
}

const variantClass = {
  primary: styles.btnPrimary,
  ghost: styles.btnGhost,
  quiet: styles.btnQuiet,
  dark: styles.btnDark,
  lime: styles.btnPrimary,
};

const sizeClass = {
  sm: styles.btnSm,
  md: '',
  lg: styles.btnLg,
};

export function Button({ variant = 'primary', size = 'md', className = '', type = 'button', children, ...props }) {
  return (
    <button type={type} className={classNames(styles.btn, variantClass[variant], sizeClass[size], className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({ to, href, variant = 'primary', size = 'md', className = '', children, external = false, ...props }) {
  const classes = classNames(styles.btn, variantClass[variant], sizeClass[size], className);
  if (href) {
    return (
      <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={classes} {...props}>
      {children}
    </Link>
  );
}

export function Arrow({ direction = 'right' }) {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false" className={direction === 'left' ? styles.arrowLeft : ''}>
      <path d="M2 8h11M9 3.8 13.2 8 9 12.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}
