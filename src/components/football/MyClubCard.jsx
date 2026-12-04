import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ClubMark from '../ui/ClubMark.jsx';
import { getClub, getClubProfileClubs } from '../../lib/football.js';
import { normalizeSearch } from '../../lib/search.js';
import { getClubGuide } from '../../content/articles.js';
import { getVerifiedSquad, getLegendsForClub } from '../../lib/squads.js';
import { getMyClubId, setMyClubId } from '../../lib/myClub.js';
import styles from '../../styles/myClub.module.css';

export default function MyClubCard({ compact = false }) {
  const clubs = useMemo(() => getClubProfileClubs().sort((a, b) => (b.playerCount || 0) - (a.playerCount || 0) || a.name.localeCompare(b.name)), []);
  const [clubId, setClubId] = useState(() => getMyClubId());
  const [query, setQuery] = useState('');
  const club = clubId ? getClub(clubId) : null;
  const squad = club ? getVerifiedSquad(club.id) : null;
  const guide = club ? getClubGuide(club.id) : null;
  const legends = club ? getLegendsForClub(club.id) : [];

  useEffect(() => {
    setClubId(getMyClubId());
  }, []);

  const filtered = useMemo(() => {
    const q = normalizeSearch(query);
    return clubs.filter((item) => !q || normalizeSearch(`${item.name} ${item.leagueName} ${item.country}`).includes(q)).slice(0, 12);
  }, [clubs, query]);

  function choose(nextId) {
    setClubId(nextId);
    setMyClubId(nextId);
  }

  if (!club) {
    return (
      <section className={`${styles.card} ${compact ? styles.compact : ''}`} aria-labelledby="my-club-heading">
        <div className={styles.head}>
          <span className="eyebrow">My club</span>
          <h2 id="my-club-heading">Give the site a home end.</h2>
          <p>Pick one club. We will put its current squad, legends, guide, history and Club Mastery challenge one click away. No account.</p>
        </div>
        <div className={styles.picker}>
          <label>
            <span className="sr-only">Find your club</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your club" />
          </label>
          <div className={styles.clubChoices}>
            {filtered.map((item) => (
              <button key={item.id} type="button" className={styles.clubChoice} onClick={() => choose(item.id)}>
                <ClubMark club={item} size={30} />
                <span><strong>{item.name}</strong><small>{item.leagueName || item.country || 'Club profile'}</small></span>
              </button>
            ))}
          </div>
          {!filtered.length ? <p className={styles.empty}>No club matches that search. Try a shorter name.</p> : null}
        </div>
      </section>
    );
  }

  return (
    <section className={`${styles.card} ${styles.selected} ${compact ? styles.compact : ''}`} aria-labelledby="my-club-heading">
      <div className={styles.selectedHead}>
        <ClubMark club={club} size={58} />
        <div>
          <span className="eyebrow">My club</span>
          <h2 id="my-club-heading">{club.name}</h2>
          <p>{[club.leagueName, club.stadium, club.country].filter(Boolean).join(' · ')}</p>
        </div>
        <button type="button" className={styles.change} onClick={() => { setClubId(null); setMyClubId(null); }}>Change</button>
      </div>
      <div className={styles.statusGrid}>
        <div><strong>{squad ? `${squad.players.length} verified` : 'Not verified'}</strong><span>current squad</span></div>
        <div><strong>{legends.length}</strong><span>curated legends</span></div>
        <div><strong>{guide ? 'Ready' : 'Soon'}</strong><span>club guide</span></div>
      </div>
      {squad ? <p className={styles.statusNote}>Current squad verified from an official source, as of {squad.asOf}. Coverage is partial and can lag transfers.</p> : <p className={styles.statusNote}>A current squad is not independently verified for this club yet. The former-player and legends records are still available.</p>}
      <div className={styles.links}>
        <Link to="/my-club" className={styles.primaryLink}>Open My Club →</Link>
        <Link to={`/clubs/${club.id}`}>Club profile</Link>
        <Link to={`/play/club-mastery?club=${club.id}`}>Club Mastery</Link>
        <Link to={`/tools/xi-builder?club=${club.id}`}>Build a club XI</Link>
        {guide ? <Link to={guide.href}>Fan guide</Link> : <Link to="/learn/club-guides">Club guides</Link>}
        <Link to={`/clubs/${club.id}?tab=statistics`}>History</Link>
      </div>
    </section>
  );
}
