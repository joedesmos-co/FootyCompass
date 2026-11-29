export default function CompassMark({ size = 32, className = '', title = 'FootyCompass compass mark' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : 'true'}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <circle cx="24" cy="24" r="20.5" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
      <circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.22" />
      <path d="M24 4.5 28.6 19.4 24 24 19.4 19.4Z" fill="var(--lime, #c4fa62)" />
      <path d="M24 43.5 19.4 28.6 24 24 28.6 28.6Z" fill="currentColor" opacity="0.28" />
      <path d="M4.5 24 19.4 19.4 24 24 19.4 28.6Z" fill="currentColor" opacity="0.7" />
      <path d="M43.5 24 28.6 28.6 24 24 28.6 19.4Z" fill="currentColor" opacity="0.7" />
      <circle cx="24" cy="24" r="2.3" fill="currentColor" />
      <path d="M24 1.8v3.1M24 43.1v3.1M1.8 24h3.1M43.1 24h3.1" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
    </svg>
  );
}
