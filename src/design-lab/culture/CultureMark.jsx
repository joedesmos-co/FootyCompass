export default function CultureMark({ size = 38, title = 'FootyCompass' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <circle cx="24" cy="24" r="22" fill="#fffcf6" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="17.5" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
      <path d="M24 4.5v39M4.5 24h39" stroke="currentColor" strokeWidth="0.7" opacity="0.2" />
      <circle cx="24" cy="24" r="6.2" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M24 8.5l4.4 11.2L24 24l-4.4-4.3z" fill="#ae302b" />
      <path d="M24 39.5l-4.4-11.2L24 24l4.4 4.3z" fill="none" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="24" cy="24" r="1.8" fill="currentColor" />
      <path d="M9.2 38.8c4-2.8 8.9-4.2 14.8-4.2s10.8 1.4 14.8 4.2" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
    </svg>
  );
}
