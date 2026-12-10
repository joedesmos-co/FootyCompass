import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PlayerMark from '../../components/ui/PlayerMark.jsx';
import players from '../../data/flairPlayerIndex.json';
import { FORMATIONS, getFormation } from '../../lib/formations.js';
import { decodeXi, encodeXi } from '../../lib/xiShare.js';
import { absoluteUrl, copyOrShare, shareNote } from '../../lib/shareResults.js';
import styles from './flair.module.css';

const STORAGE_KEY = 'flair-xi';

function readLocal() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

export default function FlairXi() {
  const [params, setParams] = useSearchParams();
  const shared = useMemo(() => {
    const decoded = decodeXi(params.get('xi'));
    return decoded && FORMATIONS[decoded.formation] ? decoded : null;
  }, []); // read the shared board once, on entry
  const [formation, setFormation] = useState(shared?.formation || '4-3-3');
  const [picks, setPicks] = useState(() => {
    const source = shared?.picks || readLocal();
    return Object.fromEntries(Object.entries(source).filter(([, id]) => players.some((player) => player.id === id)));
  });
  const [active, setActive] = useState(null);
  const [query, setQuery] = useState('');
  const [shareStatus, setShareStatus] = useState('');
  const pickerRef = useRef(null);
  const slots = getFormation(formation).slots;
  const activeSlot = slots.find((slot) => slot.id === active);
  const filled = slots.filter((slot) => picks[slot.id]).length;
  const choices = useMemo(() => players
    .filter((player) => (!activeSlot || player.role === activeSlot.role) && (!query || `${player.name} ${player.nationality} ${player.lastClubName || ''}`.toLowerCase().includes(query.toLowerCase())))
    .sort((a, b) => (b.teamTitles || 0) - (a.teamTitles || 0) || (b.individualAwards || 0) - (a.individualAwards || 0))
    .slice(0, 60), [activeSlot, query]);

  useEffect(() => {
    if (active && pickerRef.current && window.matchMedia('(max-width: 900px)').matches) {
      pickerRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [active]);

  function syncUrl(nextPicks, nextFormation = formation) {
    const next = new URLSearchParams(params);
    const encoded = encodeXi(nextFormation, getFormation(nextFormation).slots, nextPicks);
    if (encoded) next.set('xi', encoded);
    else next.delete('xi');
    setParams(next, { replace: true });
  }

  function choose(id) {
    const next = { ...picks, [active]: id };
    setPicks(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* local only */
    }
    syncUrl(next);
    setActive(null);
    setQuery('');
  }

  function reset() {
    setPicks({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* local only */
    }
    syncUrl({});
    setShareStatus('');
  }

  function changeFormation(event) {
    const nextFormation = event.target.value;
    setFormation(nextFormation);
    setPicks({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* local only */
    }
    syncUrl({}, nextFormation);
  }

  const teamLines = slots.map((slot) => `${slot.label}: ${players.find((player) => player.id === picks[slot.id])?.name || '—'}`);

  async function shareBoard() {
    const text = `FootyCompass Flair · ${formation} XI\n${teamLines.join('\n')}`;
    const result = await copyOrShare({ title: `FootyCompass Flair — ${formation} XI`, text, url: absoluteUrl('/design-lab/flair/xi', { xi: encodeXi(formation, slots, picks) }) });
    setShareStatus(shareNote(result));
  }

  async function copyTeamSheet() {
    const text = `FootyCompass Flair · ${formation} XI\n${teamLines.join('\n')}\nfootycompass.com/design-lab/flair/xi`;
    const result = await copyOrShare({ title: `FootyCompass Flair — ${formation} XI`, text, url: absoluteUrl('/design-lab/flair/xi', { xi: encodeXi(formation, slots, picks) }) });
    setShareStatus(shareNote(result));
  }

  return (
    <section className={styles.pageSection}>
      <div className={styles.sectionHead}>
        <div><span className={styles.kicker}>Flair XI · working tactics board</span><h1>Make the argument.</h1></div>
        <p>Pick a formation, tap a slot, choose a footballer. Saved locally — and the share link reopens the exact board.</p>
      </div>
      <div className={styles.xiLayout}>
        <div className={styles.pitchWrap}>
          <div className={styles.pitch}>
            {slots.map((slot) => {
              const player = players.find((item) => item.id === picks[slot.id]);
              return <button key={slot.id} type="button" className={`${styles.pitchSlot} ${player ? styles.pitchFilled : ''}`} style={{ left: `${slot.x}%`, top: `${slot.y}%` }} onClick={() => setActive(slot.id)} aria-label={`${slot.label} ${player ? player.name.split(' ').slice(-1)[0] : 'Pick'} — ${player ? 'change player' : 'choose a player'}`}><span>{slot.label}</span>{' '}<strong>{player ? player.name.split(' ').slice(-1)[0] : 'Pick'}</strong></button>;
            })}
          </div>
          <div className={styles.pitchMeta}><span>{formation} · {filled}/11 picked</span><span>Roles follow the formation, not invented ratings.</span></div>
        </div>
        <aside className={styles.xiSide}>
          <label>Formation<select value={formation} onChange={changeFormation}>{Object.keys(FORMATIONS).map((key) => <option key={key}>{key}</option>)}</select></label>
          <div className={styles.xiButtons}><button type="button" onClick={reset}>Reset XI</button><button type="button" onClick={shareBoard}>Share link</button></div>
          {shareStatus ? <p className={styles.copy} aria-live="polite">{shareStatus}</p> : null}
          {activeSlot ? (
            <div className={styles.picker} ref={pickerRef}>
              <div className={styles.pickerHead}><strong>{activeSlot.label} · pick a player</strong><button type="button" onClick={() => setActive(null)}>Close</button></div>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${activeSlot.role === 'GK' ? 'goalkeepers' : 'players'}`} autoFocus />
              <div className={styles.pickerList}>{choices.map((player) => <button key={player.id} type="button" onClick={() => choose(player.id)}>{player.portrait ? <img src={player.portrait} alt="" width="30" height="30" /> : <PlayerMark player={player} size="sm" />}<span>{player.name}<small>{player.role} · {player.nationality}</small></span></button>)}{!choices.length ? <p className={styles.copy}>No player matches that search in this role.</p> : null}</div>
            </div>
          ) : <p className={styles.copy}>Tap a slot to choose a player, or share the board once it is built. The link carries the formation and all eleven picks.</p>}
          {picks[active] ? <button type="button" className={styles.skipButton} onClick={() => { const next = { ...picks }; delete next[active]; setPicks(next); syncUrl(next); }}>Clear this slot</button> : null}
          <Link className={styles.skipButton} to="/design-lab/flair/players">Browse the player atlas →</Link>
        </aside>
      </div>
      <div className={styles.teamSheetWrap}>
        <div className={styles.teamSheet}>
          <span>FootyCompass Flair · starting XI</span>
          <strong>{formation}</strong>
          <ol>{slots.map((slot) => { const player = players.find((item) => item.id === picks[slot.id]); return <li key={slot.id}><span>{slot.label}</span><b>{player?.name || '—'}</b><small>{player ? `${player.role} · ${player.nationality}` : 'open'}</small></li>; })}</ol>
          <small>footycompass.com/design-lab/flair/xi</small>
        </div>
        <div className={styles.teamSheetActions}>
          <span className={styles.kicker}>Shareable team sheet</span>
          <p className={styles.copy}>The board link reopens this XI on any device. Copy the team sheet for a message or a post.</p>
          <button type="button" className={styles.shareTeamButton} onClick={copyTeamSheet}>Copy team sheet + link</button>
          <Link to="/design-lab/flair/arcade">Back to the arcade →</Link>
        </div>
      </div>
    </section>
  );
}
