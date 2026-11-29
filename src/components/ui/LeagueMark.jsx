import { getContrastInk, getLeagueColors } from '../../data/brand.js';
import styles from '../../styles/brand.module.css';

export default function LeagueMark({ league, size = 48, className = '' }) {
  const name = league?.name || 'League';
  const { primary, secondary, code } = getLeagueColors(league);
  const ink = getContrastInk(primary);
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`${styles.clubMark} ${className}`}
      role="img"
      aria-label={`${name} mark`}
      focusable="false"
    >
      <rect width="64" height="64" rx="2" fill={primary} />
      <path d="M0 0h64v9H0Z" fill={secondary} />
      <path d="M0 55h64v9H0Z" fill={secondary} opacity="0.7" />
      <path d="M8 16h48M8 48h48" stroke={secondary} strokeWidth="1" opacity="0.55" />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fill={ink}
        fontFamily="Archivo, Helvetica Neue, Arial, sans-serif"
        fontWeight="800"
        fontSize={code.length > 2 ? 16 : 21}
        letterSpacing="-0.6"
      >
        {code}
      </text>
    </svg>
  );
}
