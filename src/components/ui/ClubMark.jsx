import { getClubCode, getClubColors, getContrastInk } from '../../data/brand.js';
import styles from '../../styles/brand.module.css';

export default function ClubMark({ club, size = 48, className = '', quiet = false }) {
  const name = club?.name || 'Club';
  const initials = getClubCode(club);
  const { primary, secondary } = getClubColors(club);
  const ink = getContrastInk(primary);
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`${styles.clubMark} ${quiet ? styles.clubMarkQuiet : ''} ${className}`}
      role="img"
      aria-label={`${name} emblem`}
      focusable="false"
    >
      <rect width="64" height="64" rx="2" fill={primary} />
      <path d="M0 64 64 0v64Z" fill={secondary} opacity="0.92" />
      <path d="M0 0h64v3H0Z" fill={ink} opacity="0.24" />
      <path d="M5 5h54v54H5Z" fill="none" stroke={ink} strokeWidth="0.8" opacity="0.28" />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fill={ink}
        fontFamily="Archivo, Helvetica Neue, Arial, sans-serif"
        fontWeight="800"
        fontSize={initials.length > 3 ? 11 : initials.length === 3 ? 15 : 21}
        letterSpacing="-0.8"
      >
        {initials}
      </text>
    </svg>
  );
}
