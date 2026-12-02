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
      <circle cx="32" cy="32" r="31" fill={primary} />
      <circle cx="32" cy="32" r="26" fill="none" stroke={secondary} strokeWidth="3" />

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
