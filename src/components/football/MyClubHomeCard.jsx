import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ClubMark from '../ui/ClubMark.jsx';
import { getMyClubId, setMyClubId } from '../../lib/myClub.js';
import styles from '../../styles/myClub.module.css';

const normalizeSearch = (value = '') => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[øØ]/g, 'o').replace(/[đĐ]/g, 'd').replace(/&/g, ' and ').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');

export default function MyClubHomeCard({ clubs = [], compact = false }) {
  const [clubId, setClubId] = useState(() => getMyClubId());
  const [query, setQuery] = useState('');
  const club = clubs.find((item) => item.id === clubId) || null;
  useEffect(() => { setClubId(getMyClubId()); }, []);
  const filtered = useMemo(() => {
    const q = normalizeSearch(query);
    return clubs.filter((item) => !q || normalizeSearch(`${item.name} ${item.leagueName} ${item.country}`).includes(q)).slice(0, 12);
  }, [clubs, query]);
  function choose(nextId) { setClubId(nextId); setMyClubId(nextId); }
  if (!club) {
    return (
      <section className={`${styles.card} ${compact ? styles.compact : ''}`} aria-labelledby="my-club-heading">
        <div className={styles.head}><span className="eyebrow">My club</span><h2 id="my-club-heading">Give the site a home end.</h2><p>Pick one club. Its legends, guide, history and Club Mastery challenge stay one click away. No account.</p></div>
        <div className={styles.picker}>
          <label><span className="sr-only">Find your club</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your club" /></label>
          <div className={styles.clubChoices}>{filtered.map((item) => <button key={item.id} type="button" className={styles.clubChoice} onClick={() => choose(item.id)}><ClubMark club={item} size={30} /><span><strong>{item.name}</strong><small>{item.leagueName || item.country || 'Club profile'}</small></span></button>)}</div>
          {!filtered.length ? <p className={styles.empty}>No club matches that search. Try a shorter name.</p> : null}
        </div>
      </section>
    );
  }
  return (
    <section className={`${styles.card} ${styles.selected} ${compact ? styles.compact : ''}`} aria-labelledby="my-club-heading">
      <div className={styles.selectedHead}><ClubMark club={club} size={58} /><div><span className="eyebrow">My club</span><h2 id="my-club-heading">{club.name}</h2><p>{[club.leagueName, club.country].filter(Boolean).join(' · ')}</p></div><button type="button" className={styles.change} onClick={() => { setClubId(null); setMyClubId(null); }}>Change</button></div>
      <div className={styles.statusGrid}><div><strong>{club.squadCount ? `${club.squadCount} verified` : 'Not verified'}</strong><span>current squad</span></div><div><strong>{club.legendName || '—'}</strong><span>legend file</span></div><div><strong>{club.hasGuide ? 'Ready' : 'Soon'}</strong><span>club guide</span></div></div>
      <p className={styles.statusNote}>{club.squadCount ? `Current squad verified from an official source on the full My Club page.` : 'A current squad is not independently verified for this club yet. The legends, guide and history are still available.'}</p>
      <div className={styles.links}><Link to="/my-club" className={styles.primaryLink}>Open My Club →</Link><Link to={`/clubs/${club.id}`}>Club profile</Link><Link to={`/play/club-mastery?club=${club.id}`}>Club Mastery</Link><Link to={`/tools/xi-builder?club=${club.id}`}>Build a club XI</Link><Link to={`/clubs/${club.id}?tab=statistics`}>History</Link></div>
    </section>
  );
}
