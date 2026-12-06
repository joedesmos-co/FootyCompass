import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Arrow } from './Button.jsx';
import styles from '../../styles/ui.module.css';

export default function SearchBar({ large = false, placeholder = 'Search players, clubs, leagues, guides…', defaultValue = '', autoFocus = false, id = 'site-search' }) {
  const [value, setValue] = useState(defaultValue);
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    const q = value.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  }

  return (
    <form className={`${styles.searchBar} ${large ? styles.searchBarLarge : ''}`} role="search" action="/search" method="get" onSubmit={submit}>
      <label htmlFor={id} className="sr-only">
        Search FootyCompass
      </label>
      <span className={styles.searchBarIcon} aria-hidden="true">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="m13 13 4 4" strokeLinecap="square" />
        </svg>
      </span>
      <input
        id={id}
        className={styles.searchBarInput}
        type="search"
        name="q"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        autoFocus={autoFocus}
        enterKeyHint="search"
      />
      <button type="submit" className={styles.searchBarSubmit} aria-label="Search">
        <span>Search</span>
        <Arrow />
      </button>
    </form>
  );
}
