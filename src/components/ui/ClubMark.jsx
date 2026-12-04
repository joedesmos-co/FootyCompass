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
      <circle cx="32" cy="32" r="31" fill={primary} />
      <circle cx="32" cy="32" r="26.5" fill="none" stroke={secondary} strokeWidth="3.5" />
      <circle cx="32" cy="32" r="21.5" fill={ink} opacity="0.1" />
      <circle cx="32" cy="32" r="20" fill="none" stroke={ink} strokeWidth="0.9" opacity="0.38" />
      <text
        x="32"
        y="38"
        textAnchor="middle"
        fill={ink}
        fontFamily="Barlow Condensed, Archivo, Helvetica Neue, Arial, sans-serif"
        fontWeight="800"
        fontSize={initials.length > 3 ? 10 : initials.length === 3 ? 14 : 20}
        letterSpacing="-0.7"
      >
        {initials}
      </text>
    </svg>
  );
}
