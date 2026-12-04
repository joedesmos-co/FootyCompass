import { useId } from 'react';
import { getClubCode, getClubColors, getContrastInk } from '../../data/brand.js';
import styles from '../../styles/brand.module.css';

export default function ClubMark({ club, size = 48, className = '', quiet = false }) {
  const name = club?.name || 'Club';
  const initials = getClubCode(club);
  const { primary, secondary } = getClubColors(club);
  const ink = getContrastInk(primary);
  const clipId = `club-mark-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const variant = [...String(club?.id || name)].reduce((total, character) => total + character.charCodeAt(0), 0) % 5;
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`${styles.clubMark} ${quiet ? styles.clubMarkQuiet : ''} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs><clipPath id={clipId}><circle cx="32" cy="32" r="31" /></clipPath></defs>
      <g clipPath={`url(#${clipId})`}>
        <circle cx="32" cy="32" r="31" fill={primary} />
        {variant === 0 ? <rect x="32" y="0" width="32" height="64" fill={secondary} opacity="0.42" /> : null}
        {variant === 1 ? <rect x="0" y="23" width="64" height="18" fill={secondary} opacity="0.42" /> : null}
        {variant === 2 ? <path d="M0 52 L52 0 L64 0 L12 64 L0 64 Z" fill={secondary} opacity="0.36" /> : null}
        {variant === 3 ? <rect x="24" y="0" width="16" height="64" fill={secondary} opacity="0.38" /> : null}
        {variant === 4 ? <><rect x="0" y="18" width="64" height="6" fill={secondary} opacity="0.4" /><rect x="0" y="42" width="64" height="6" fill={secondary} opacity="0.4" /></> : null}
        <circle cx="32" cy="32" r="31" fill="none" stroke={ink} strokeWidth="2" opacity="0.22" />
      </g>
      <circle cx="32" cy="32" r="27" fill="none" stroke={secondary} strokeWidth="2.2" opacity="0.95" />
      <circle cx="32" cy="32" r="21.5" fill={ink} opacity="0.12" />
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
