import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import { getPlayer, players, roleLabel } from '../../lib/football.js';
import { FORMATION_KEYS, getFormation } from '../../lib/formations.js';
import { getClubColors, getInitials } from '../../data/brand.js';
import { normalizeSearch } from '../../lib/search.js';
import { readJson, writeJson } from '../../lib/storage.js';
import { exportCultureLineup } from './exportCultureLineup.js';
import Frame from './Frame.jsx';
import styles from './styles.module.css';

const STORAGE_KEY = 'design-lab.culture.xi.v1';
const ROLE_FILTERS = [
  { id: '', label: 'All roles' },
  { id: 'GK', label: 'Goalkeepers' },
  { id: 'DF', label: 'Defenders' },
  { id: 'MF', label: 'Midfielders' },
  { id: 'FW', label: 'Forwards' },
];

function emptySlots(formation) {
  return Object.fromEntries(getFormation(formation).slots.map((slot) => [slot.id, null]));
}

function surname(name = '') {
  return name.split(' ').slice(-1)[0];
}

function BoardPitch({ formation, slotDefs, playersBySlot, selectedSlotId, onSelect }) {
  return (
    <div className={styles.boardPitch} aria-label="Starting XI pitch">
      <svg className={styles.boardLines} viewBox="0 0 100 154" preserveAspectRatio="none" aria-hidden="true">
        <rect x="1" y="1" width="98" height="152" fill="none" stroke="currentColor" strokeWidth="0.55" />
        <path d="M1 77h98" stroke="currentColor" strokeWidth="0.55" />
        <circle cx="50" cy="77" r="9.15" fill="none" stroke="currentColor" strokeWidth="0.55" />
        <circle cx="50" cy="77" r="0.7" fill="currentColor" />
        <rect x="20" y="1" width="60" height="16.5" fill="none" stroke="currentColor" strokeWidth="0.55" />
        <rect x="35" y="1" width="30" height="5.5" fill="none" stroke="currentColor" strokeWidth="0.55" />
        <rect x="20" y="136.5" width="60" height="16.5" fill="none" stroke="currentColor" strokeWidth="0.55" />
        <rect x="35" y="147" width="30" height="5.5" fill="none" stroke="currentColor" strokeWidth="0.55" />
        <circle cx="50" cy="11.5" r="0.7" fill="currentColor" />
        <circle cx="50" cy="142.5" r="0.7" fill="currentColor" />
        <path d="M38.5 16.5a11.5 11.5 0 0 0 23 0" fill="none" stroke="currentColor" strokeWidth="0.55" />
        <path d="M38.5 137.5a11.5 11.5 0 0 1 23 0" fill="none" stroke="currentColor" strokeWidth="0.55" />
      </svg>
      {slotDefs.map((slot) => {
        const player = playersBySlot[slot.id];
        const colors = player?.lastClubId ? getClubColors(player.lastClubId) : null;
        return (
          <button
            key={slot.id}
            type="button"
            className={`${styles.boardSlot} ${player ? styles.boardSlotFilled : styles.boardSlotEmpty} ${selectedSlotId === slot.id ? styles.boardSlotSelected : ''}`}
            style={{ '--x': `${slot.x}%`, '--y': `${slot.y}%`, '--slot-club': colors?.primary || '#fffcf6' }}
            onClick={() => onSelect(slot.id)}
            aria-pressed={selectedSlotId === slot.id}
          >
            {player ? (
              <>
                <span className={styles.boardPlayerCircle}><span>{getInitials(player.name)}</span></span>
                <span className={styles.boardPlayerName}>{surname(player.name)}</span>
                <span className={styles.boardPlayerRole}>{slot.label}</span>
              </>
            ) : (
              <>
                <span className={styles.boardEmptyCircle}>{slot.label}</span>
                <span className={styles.boardEmptyHint}>Select</span>
              </>
            )}
          </button>
        );
      })}
      <div className={styles.boardFormationPlate}>{formation}</div>
    </div>
  );
}

export default function CultureXi() {
  const [formation, setFormation] = useState('4-3-3');
  const [slots, setSlots] = useState(() => emptySlots('4-3-3'));
  const [title, setTitle] = useState('My Football Culture XI');
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [status, setStatus] = useState('Select a position on the pitch to choose a player.');
  const [exporting, setExporting] = useState(false);
  const pickerRef = useRef(null);
  const searchRef = useRef(null);
  const shape = getFormation(formation);
  const slotDefs = shape.slots;
  const selectedSlot = slotDefs.find((slot) => slot.id === selectedSlotId) || null;
  const playersBySlot = Object.fromEntries(slotDefs.map((slot) => [slot.id, slots[slot.id] ? getPlayer(slots[slot.id]) : null]));
  const selectedCount = Object.values(playersBySlot).filter(Boolean).length;

  useEffect(() => {
    const saved = readJson(STORAGE_KEY, null);
    if (saved?.formation && saved?.slots) {
      setFormation(saved.formation);
      setSlots({ ...emptySlots(saved.formation), ...saved.slots });
      if (saved.title) setTitle(saved.title);
      setStatus('Saved XI loaded from this browser.');
    }
  }, []);

  const pool = useMemo(() => {
    const q = normalizeSearch(query);
    return players
      .filter((player) => {
        if (roleFilter && player.role !== roleFilter) return false;
        if (!q) return true;
        const haystack = normalizeSearch([player.name, player.nationality, ...(player.spells || []).map((spell) => spell.clubName)].join(' '));
        return haystack.includes(q);
      })
      .sort((a, b) => {
        if (selectedSlot) {
          const aMatch = a.role === selectedSlot.role ? 0 : 1;
          const bMatch = b.role === selectedSlot.role ? 0 : 1;
          if (aMatch !== bMatch) return aMatch - bMatch;
        }
        return a.name.localeCompare(b.name);
      });
  }, [query, roleFilter, selectedSlot]);

  function selectSlot(slotId) {
    setSelectedSlotId(slotId);
    setQuery('');
    setRoleFilter('');
    setStatus('');
    if (window.innerWidth < 960) {
      window.setTimeout(() => {
        pickerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        searchRef.current?.focus();
      }, 60);
    } else {
      window.setTimeout(() => searchRef.current?.focus(), 40);
    }
  }

  function assign(playerId) {
    if (!selectedSlotId) return;
    const player = getPlayer(playerId);
    setSlots((current) => {
      const next = { ...current };
      const existing = Object.keys(next).find((key) => next[key] === playerId && key !== selectedSlotId);
      if (existing) {
        const displaced = next[selectedSlotId];
        if (displaced) next[existing] = displaced;
        else delete next[existing];
      }
      next[selectedSlotId] = playerId;
      return next;
    });
    setStatus(`${player?.name || 'Player'} placed at ${selectedSlot?.label || 'the selected position'}.`);
  }

  function removeSelected() {
    if (!selectedSlotId) return;
    setSlots((current) => ({ ...current, [selectedSlotId]: null }));
    setStatus('Player removed from the XI.');
  }

  function changeFormation(nextFormation) {
    const ordered = slotDefs.map((slot) => slots[slot.id]).filter(Boolean);
    const next = Object.fromEntries(getFormation(nextFormation).slots.map((slot, index) => [slot.id, ordered[index] || null]));
    setFormation(nextFormation);
    setSlots(next);
    setSelectedSlotId(null);
    setStatus(`Formation changed to ${nextFormation}. Players kept in order.`);
  }

  function save() {
    writeJson(STORAGE_KEY, { title, formation, slots, savedAt: new Date().toISOString() });
    setStatus('Saved locally in this browser. No account, no server.');
  }

  function clear() {
    if (selectedCount && !window.confirm('Clear all selected players?')) return;
    setSlots(emptySlots(formation));
    setSelectedSlotId(null);
    setStatus('XI cleared.');
  }

  async function download() {
    if (selectedCount < 11) {
      setStatus(`Fill all 11 positions before exporting. ${11 - selectedCount} still empty.`);
      return;
    }
    setExporting(true);
    setStatus('Rendering your tactics board…');
    const ok = await exportCultureLineup({ title, formation, slotDefs, playersBySlot });
    setExporting(false);
    setStatus(ok ? 'PNG exported. Check your downloads.' : 'The export could not be created in this browser.');
  }

  return (
    <Frame active="xi">
      <Seo
        title="Starting XI — Football Culture tactics board"
        description="A working programme-inspired tactics board: seven formations, the full FootyCompass player register, local saves and a designed PNG export."
        noindex
      />

      <div className={`${styles.container} ${styles.breadcrumbRow}`}>
        <span><Link to="/design-lab/culture">Front page</Link> / Tools / Starting XI</span>
        <span className={styles.fileNumber}>Tactics board · 4-3-3</span>
      </div>

      <section className={styles.xiHero}>
        <div className={`${styles.container} ${styles.xiHeroGrid}`}>
          <div>
            <span className={styles.eyebrow}>Tools / starting XI</span>
            <h1>Pick the XI.<br /><em>Make the argument.</em></h1>
            <p>A proper tactics board, not a form. Choose a shape, fill every position from the sourced player register, then save it or export a print-ready team sheet.</p>
          </div>
          <div className={styles.xiHeroStats}>
            <div><strong>142</strong><span>players in the register</span></div>
            <div><strong>7</strong><span>formations</span></div>
            <div><strong>11</strong><span>positions to fill</span></div>
            <div><strong>0</strong><span>fake ratings</span></div>
          </div>
        </div>
      </section>

      <section className={styles.xiBody}>
        <div className={styles.container}>
          <div className={styles.xiBuilder}>
            <div className={styles.xiToolbar}>
              <label className={styles.xiTitleField}>
                <span>Team title</span>
                <input value={title} maxLength={64} onChange={(event) => setTitle(event.target.value)} placeholder="My Football Culture XI" />
              </label>
              <label className={styles.xiFormationField}>
                <span>Formation</span>
                <select value={formation} onChange={(event) => changeFormation(event.target.value)}>
                  {FORMATION_KEYS.map((key) => <option key={key} value={key}>{key}</option>)}
                </select>
              </label>
              <div className={styles.xiToolbarActions}>
                <button type="button" className={`${styles.button} ${styles.buttonGhost}`} onClick={save}>Save</button>
                <button type="button" className={styles.button} onClick={download} disabled={exporting}>{exporting ? 'Exporting…' : 'Export PNG'}</button>
                <button type="button" className={styles.xiClear} onClick={clear}>Clear</button>
              </div>
            </div>

            <div className={styles.xiStatus} aria-live="polite">
              <span>{selectedCount}/11 selected</span>
              <span>{status}</span>
            </div>

            <div className={styles.xiGrid}>
              <div className={styles.xiPitchPanel}>
                <div className={styles.xiPitchHead}>
                  <div>
                    <span className={styles.eyebrow}>The pitch</span>
                    <h2>{formation}</h2>
                    <p>{shape.description}</p>
                  </div>
                  <span className={styles.xiPitchCount}>{selectedCount}<small>/11</small></span>
                </div>
                <BoardPitch formation={formation} slotDefs={slotDefs} playersBySlot={playersBySlot} selectedSlotId={selectedSlotId} onSelect={selectSlot} />
                <p className={styles.xiPitchNote}>Tap or click any position to choose a player. Role matches are recommendations, not restrictions. No shirt numbers are invented.</p>
              </div>

              <div className={styles.xiPicker} ref={pickerRef}>
                {selectedSlot ? (
                  <>
                    <div className={styles.xiPickerHead}>
                      <div>
                        <span className={styles.eyebrow}>Select player</span>
                        <h2>{selectedSlot.label} <em>· {roleLabel(selectedSlot.role)}</em></h2>
                      </div>
                      <button type="button" className={styles.xiClose} onClick={() => setSelectedSlotId(null)} aria-label="Close player picker">Close</button>
                    </div>
                    {playersBySlot[selectedSlot.id] ? (
                      <div className={styles.xiCurrentPlayer}>
                        <span className={styles.xiPlayerBadge}>{getInitials(playersBySlot[selectedSlot.id].name)}</span>
                        <div><strong>{playersBySlot[selectedSlot.id].name}</strong><span>{playersBySlot[selectedSlot.id].nationality} · {roleLabel(playersBySlot[selectedSlot.id].role)}</span></div>
                        <button type="button" onClick={removeSelected}>Remove</button>
                      </div>
                    ) : null}
                    <label className={styles.xiSearch}>
                      <span className={styles.srOnly}>Search players</span>
                      <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the player register…" />
                    </label>
                    <div className={styles.xiFilters}>
                      <label>
                        <span className="sr-only">Filter by role</span>
                        <select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)}>
                          {ROLE_FILTERS.map((role) => <option key={role.id} value={role.id}>{role.label}</option>)}
                        </select>
                      </label>
                      <span>{pool.length} available</span>
                    </div>
                    <div className={styles.xiPlayerList} aria-label="Available players">
                      {pool.slice(0, 80).map((player) => {
                        const inXi = Object.keys(slots).find((key) => slots[key] === player.id && key !== selectedSlot.id);
                        const recommended = player.role === selectedSlot.role;
                        return (
                          <button key={player.id} type="button" className={`${styles.xiPlayerRow} ${inXi ? styles.xiPlayerIn : ''}`} onClick={() => assign(player.id)}>
                            <span className={styles.xiRowBadge} style={{ '--row-club': getClubColors(player.lastClubId || player.id).primary }}>{getInitials(player.name)}</span>
                            <span className={styles.xiRowBody}>
                              <strong>{player.name}</strong>
                              <small>{player.nationality} · {roleLabel(player.role)} · {player.lastClubName || 'club not recorded'}</small>
                            </span>
                            {recommended ? <span className={styles.xiRecommend}>Role</span> : null}
                            <span className={styles.xiAdd}>{inXi ? 'In XI' : 'Add'}</span>
                          </button>
                        );
                      })}
                      {!pool.length ? <p className={styles.xiEmpty}>No players match that search and role combination.</p> : null}
                    </div>
                    <p className={styles.xiPickerNote}>Showing {Math.min(pool.length, 80)} of {pool.length} matching players. The pitch accepts any player in any slot.</p>
                  </>
                ) : (
                  <div className={styles.xiPickerIdle}>
                    <span className={styles.xiIdleNumber}>XI</span>
                    <span className={styles.eyebrow}>Player picker</span>
                    <h2>Choose a position.</h2>
                    <p>Select any position on the pitch, then search the register. You can replace a player at any time.</p>
                    <div className={styles.xiIdleSteps}>
                      <span><strong>01</strong> Pick a slot</span>
                      <span><strong>02</strong> Search a player</span>
                      <span><strong>03</strong> Save or export</span>
                    </div>
                    <Link to="/design-lab/culture/player" className={styles.textLink}>Open the Messi player file →</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Frame>
  );
}
