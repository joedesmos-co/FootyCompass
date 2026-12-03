import { useMemo, useRef, useState } from 'react';
import Pitch from '../football/Pitch.jsx';
import PlayerMark from '../ui/PlayerMark.jsx';
import { Button } from '../ui/Button.jsx';
import CompassMark from '../brand/CompassMark.jsx';
import { getClub, getClubProfileClubs, getPlayer, players, roleLabel } from '../../lib/football.js';
import { FORMATION_KEYS, getFormation } from '../../lib/formations.js';
import { exportLineupPng } from '../../lib/lineupExport.js';
import { readJson, writeJson } from '../../lib/storage.js';
import { normalizeSearch } from '../../lib/search.js';
import styles from '../../styles/tools.module.css';

function fitsSlot(player, slot) {
  if (!player || !slot) return false;
  if (player.role === slot.role) return true;
  const target = normalizeSearch(roleLabel(slot.role));
  return (player.positions || []).some((position) => {
    const value = normalizeSearch(position);
    return value === target || value.includes(target) || target.includes(value);
  });
}

const ROLE_FILTERS = [
  { value: '', label: 'All roles' },
  { value: 'GK', label: 'GK' },
  { value: 'DF', label: 'DF' },
  { value: 'MF', label: 'MF' },
  { value: 'FW', label: 'FW' },
];

function initialPlayers(formationKey) {
  return Object.fromEntries(getFormation(formationKey).slots.map((slot) => [slot.id, null]));
}

export default function LineupBuilder({ mode = 'xi', initial = null, storageKey = 'xi.v1', defaultTitle = 'My FootyCompass XI' }) {
  const saved = useMemo(() => (initial ? null : readJson(storageKey, null)), [initial, storageKey]);
  const starting = initial || saved || null;
  const [formationKey, setFormationKey] = useState(starting?.formation || '4-3-3');
  const [slotIds, setSlotIds] = useState(starting?.slots || initialPlayers(formationKey));
  const [title, setTitle] = useState(starting?.title || defaultTitle);
  const [clubFilter, setClubFilter] = useState(initial?.clubId || '');
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [nationalityFilter, setNationalityFilter] = useState('');
  const [status, setStatus] = useState(initial ? 'Preset loaded. Click any position to edit it.' : saved ? 'Saved lineup loaded from this browser.' : '');
  const [exporting, setExporting] = useState(false);
  const searchRef = useRef(null);
  const pickerRef = useRef(null);

  const slotDefs = getFormation(formationKey).slots;
  const selectedSlot = slotDefs.find((slot) => slot.id === selectedSlotId) || null;
  const playersBySlot = Object.fromEntries(slotDefs.map((slot) => [slot.id, slotIds[slot.id] ? getPlayer(slotIds[slot.id]) : null]));
  const selectedCount = Object.values(playersBySlot).filter(Boolean).length;
  const allClubs = useMemo(() => getClubProfileClubs(), []);
  const nationalityCounts = useMemo(() => {
    const counts = new Map();
    for (const player of players) {
      if (player.nationality) counts.set(player.nationality, (counts.get(player.nationality) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, []);

  const pool = useMemo(() => {
    const q = normalizeSearch(query);
    return players
      .filter((player) => {
        if (clubFilter && !player.spells.some((spell) => spell.clubId === clubFilter)) return false;
        if (roleFilter && player.role !== roleFilter) return false;
        if (nationalityFilter && player.nationality !== nationalityFilter) return false;
        if (q) {
          const haystack = normalizeSearch([player.name, player.nationality, ...(player.positions || []), ...(player.spells || []).map((s) => s.clubName)].join(' '));
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (selectedSlot) {
          const aMatch = fitsSlot(a, selectedSlot) ? 0 : 1;
          const bMatch = fitsSlot(b, selectedSlot) ? 0 : 1;
          if (aMatch !== bMatch) return aMatch - bMatch;
          if (aMatch === 0) {
            const honours = (b.honours?.length || 0) - (a.honours?.length || 0);
            if (honours) return honours;
          }
        }
        return a.name.localeCompare(b.name);
      });
  }, [query, roleFilter, nationalityFilter, clubFilter, selectedSlot]);

  function selectSlot(slotId) {
    setSelectedSlotId(slotId);
    setQuery('');
    setRoleFilter('');
    setNationalityFilter('');
    setStatus('');
    window.setTimeout(() => {
      searchRef.current?.focus();
      if (window.innerWidth < 960) pickerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  }

  function assign(playerId) {
    if (!selectedSlotId) return;
    const existing = Object.keys(slotIds).find((key) => slotIds[key] === playerId && key !== selectedSlotId);
    const displaced = existing ? getPlayer(slotIds[existing]) : null;
    setSlotIds((current) => {
      const next = { ...current };
      if (existing) {
        const currentPlayer = next[selectedSlotId];
        if (currentPlayer) next[existing] = currentPlayer;
        else delete next[existing];
      }
      next[selectedSlotId] = playerId;
      return next;
    });
    setStatus(`${getPlayer(playerId)?.name || 'Player'} placed at ${selectedSlot?.label || 'the selected position'}.${displaced ? ` ${displaced.name} moved to the vacated slot.` : ''}`);
  }

  function removeSelected() {
    if (!selectedSlotId) return;
    setSlotIds((current) => ({ ...current, [selectedSlotId]: null }));
    setStatus('Player removed from the lineup.');
  }

  function changeFormation(key) {
    const ordered = slotDefs.map((slot) => slotIds[slot.id]).filter(Boolean);
    const next = Object.fromEntries(getFormation(key).slots.map((slot, index) => [slot.id, ordered[index] || null]));
    setFormationKey(key);
    setSlotIds(next);
    setSelectedSlotId(null);
    setStatus(`Formation changed to ${key}. Players kept in order.`);
  }

  function save() {
    writeJson(storageKey, { title, formation: formationKey, slots: slotIds, savedAt: new Date().toISOString() });
    setStatus('Saved locally in this browser. No account, no server.');
  }

  function clear() {
    if (selectedCount && !window.confirm('Clear all selected players?')) return;
    setSlotIds(initialPlayers(formationKey));
    setSelectedSlotId(null);
    setStatus('Lineup cleared.');
  }

  async function download() {
    if (selectedCount < 11) {
      setStatus(`Fill all 11 positions before exporting. ${11 - selectedCount} still empty.`);
      return;
    }
    setExporting(true);
    setStatus('Rendering your lineup image…');
    const ok = await exportLineupPng({
      title,
      formation: formationKey,
      slotDefs,
      playersBySlot,
    });
    setExporting(false);
    setStatus(ok ? 'PNG exported. Check your downloads.' : 'The export could not be created in this browser.');
  }

  return (
    <div className={styles.builder}>
      <div className={styles.toolbar}>
        <label className={styles.titleField}>
          <span>Team title</span>
          <input value={title} maxLength={64} onChange={(event) => setTitle(event.target.value)} placeholder="My FootyCompass XI" />
        </label>
        <label className={styles.formationField}>
          <span>Formation</span>
          <select value={formationKey} onChange={(event) => changeFormation(event.target.value)}>
            {FORMATION_KEYS.map((key) => <option key={key} value={key}>{key}</option>)}
          </select>
        </label>
        <div className={styles.toolbarActions}>
          <Button type="button" variant="ghost" size="sm" onClick={save}>Save</Button>
          <Button type="button" variant="primary" size="sm" onClick={download} disabled={exporting}>{exporting ? 'Exporting…' : 'Export PNG'}</Button>
          <Button type="button" variant="quiet" size="sm" onClick={clear}>Clear</Button>
        </div>
      </div>

      <div className={styles.statusLine} aria-live="polite">
        <span>{selectedCount}/11 selected</span>
        {status ? <span>{status}</span> : <span>Select a position on the pitch to choose a player.</span>}
      </div>

      <div className={styles.builderGrid}>
        <div className={styles.pitchPanel}>
          <div className={styles.pitchHead}>
            <div>
              <span className="eyebrow">The pitch</span>
              <h2>{formationKey}</h2>
              <p>{getFormation(formationKey).description}</p>
            </div>
            <span className={styles.pitchCount}>{selectedCount}/11</span>
          </div>
          <Pitch
            formation={formationKey}
            players={playersBySlot}
            onSlotClick={selectSlot}
            selectedSlotId={selectedSlotId}
            interactive
            label={`${title} formation`}
          />
          <p className={styles.pitchNote}>Tap or click a position to choose a player. Any player can fill any slot; role matches are recommendations, not restrictions.</p>
        </div>

        <div className={styles.pickerPanel} ref={pickerRef}>
          {selectedSlot ? (
            <>
              <div className={styles.pickerHead}>
                <div>
                  <span className="eyebrow">Select player</span>
                  <h2>{selectedSlot.label} <span>· {roleLabel(selectedSlot.role)}</span></h2>
                </div>
                <button type="button" className={styles.closePicker} onClick={() => setSelectedSlotId(null)} aria-label="Close player picker">Close</button>
              </div>
              {playersBySlot[selectedSlot.id] ? (
                <div className={styles.currentPlayer}>
                  <PlayerMark player={playersBySlot[selectedSlot.id]} club={playersBySlot[selectedSlot.id].lastClubId ? getClub(playersBySlot[selectedSlot.id].lastClubId) : null} size="sm" />
                  <div>
                    <strong>{playersBySlot[selectedSlot.id].name}</strong>
                    <span>{playersBySlot[selectedSlot.id].nationality} · {playersBySlot[selectedSlot.id].positions?.[0] || roleLabel(playersBySlot[selectedSlot.id].role)}</span>
                  </div>
                  <button type="button" onClick={removeSelected}>Remove</button>
                </div>
              ) : null}
              <label className={styles.pickerSearch}>
                <span className="sr-only">Search players</span>
                <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the player pool…" />
              </label>
              <div className={styles.pickerFilters}>
                <label>
                  <span className="sr-only">Filter by role</span>
                  <select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)}>
                    {ROLE_FILTERS.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                  </select>
                </label>
                <label>
                  <span className="sr-only">Filter by club</span>
                  <select value={clubFilter} onChange={(event) => setClubFilter(event.target.value)}>
                    <option value="">All clubs</option>
                    {allClubs.map((item) => <option key={item.id} value={item.id}>{item.name} · {item.playerCount}</option>)}
                  </select>
                </label>
                <label>
                  <span className="sr-only">Filter by nationality</span>
                  <select value={nationalityFilter} onChange={(event) => setNationalityFilter(event.target.value)}>
                    <option value="">All nationalities</option>
                    {nationalityCounts.map(([nation, count]) => <option key={nation} value={nation}>{nation} · {count}</option>)}
                  </select>
                </label>
                {clubFilter || roleFilter || nationalityFilter ? (
                  <button type="button" className={styles.filterChip} onClick={() => { setClubFilter(''); setRoleFilter(''); setNationalityFilter(''); }}>
                    Clear filters ×
                  </button>
                ) : null}
              </div>
              <div className={styles.pickerList} aria-label="Available players">
                {pool.slice(0, 90).map((player) => {
                  const currentSlotForPlayer = Object.keys(slotIds).find((key) => slotIds[key] === player.id && key !== selectedSlotId);
                  const recommended = fitsSlot(player, selectedSlot);
                  return (
                    <button key={player.id} type="button" className={`${styles.pickerRow} ${currentSlotForPlayer ? styles.pickerRowInXi : ''} ${recommended ? styles.pickerRowRecommended : ''}`} onClick={() => assign(player.id)}>
                      <PlayerMark player={player} club={player.lastClubId ? getClub(player.lastClubId) : null} size="sm" />
                      <span className={styles.pickerBody}>
                        <span className={styles.pickerName}>{player.name}</span>
                        <span className={styles.pickerMeta}>{player.nationality} · {roleLabel(player.role)} · {player.lastClubName || 'club not recorded'}</span>
                      </span>
                      {recommended ? <span className={styles.recommended}>Recommended</span> : null}
                      {currentSlotForPlayer ? <span className={styles.inXi}>In XI · move</span> : <span className={styles.addPlayer}>Add</span>}
                    </button>
                  );
                })}
                {!pool.length ? <p className={styles.pickerEmpty}>No players match that search and filter combination.</p> : null}
              </div>
              <p className={styles.pickerNote}>Showing {Math.min(pool.length, 90)} of {pool.length} matching players. Recommendations use the broad role and listed positions; honours break ties. Any player can still fill any slot.</p>
            </>
          ) : (
            <div className={styles.pickerIdle}>
              <CompassMark size={70} title={null} />
              <span className="eyebrow">Player picker</span>
              <h2>Choose a position.</h2>
              <p>Select any slot on the pitch, then search or filter the player pool. You can replace a player at any time.</p>
              <div className={styles.idleSteps}>
                <span><strong>01</strong> Pick a slot</span>
                <span><strong>02</strong> Search a player</span>
                <span><strong>03</strong> Save or export</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={styles.builderFoot}>
        <span>Local-first: saved lineups stay in this browser. Export images use original FootyCompass marks, not official crests or player photos.</span>
        {mode === 'dream' ? <span>Dream Team mode · same builder, different starting point.</span> : <span>Starting XI mode · any formation, any player.</span>}
      </div>
    </div>
  );
}
