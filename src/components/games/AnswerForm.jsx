import { useState } from 'react';
import styles from '../../styles/games.module.css';

export default function AnswerForm({ value, onChange, onSubmit, suggestions = [], disabled = false, placeholder = 'Type a player name', label = 'Your answer', hint = null, submitLabel = 'Submit answer' }) {
  const [focused, setFocused] = useState(false);
  const visible = focused && suggestions.length > 0;

  return (
    <form className={styles.answerForm} onSubmit={onSubmit}>
      <label className={styles.answerLabel} htmlFor="answer-input">{label}</label>
      <div className={styles.answerRow}>
        <input
          id="answer-input"
          className={styles.answerInput}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => window.setTimeout(() => setFocused(false), 160)}
          placeholder={placeholder}
          autoComplete="off"
          disabled={disabled}
          aria-describedby={hint ? 'answer-hint' : undefined}
        />
        <button type="submit" className={styles.answerSubmit} disabled={disabled || !value.trim()}>
          {submitLabel}
        </button>
      </div>
      {hint ? <p id="answer-hint" className={styles.answerHint}>{hint}</p> : null}
      {visible ? (
        <div className={styles.answerSuggestions}>
          {suggestions.map((player) => (
            <button key={player.id} type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => { onChange(player.name); onSubmit(event, player.name); }}>
              {player.name}
            </button>
          ))}
        </div>
      ) : null}
    </form>
  );
}
