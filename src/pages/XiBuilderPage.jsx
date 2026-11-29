import { useSearchParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import LineupBuilder from '../components/tools/LineupBuilder.jsx';
import { getClub } from '../lib/football.js';
import { STORAGE_KEYS } from '../lib/storage.js';
import styles from '../styles/tools.module.css';

export default function XiBuilderPage() {
  const [params] = useSearchParams();
  const club = getClub(params.get('club'));
  const initial = club
    ? {
        title: `${club.name} XI`,
        formation: '4-3-3',
        slots: {},
        clubId: club.id,
      }
    : null;

  return (
    <>
      <Seo
        title="Starting XI Builder — formation, players and PNG export"
        description="Build a football starting XI on a real pitch. Seven formations, searchable players, local saves and a polished 1200×1600 PNG export with original FootyCompass marks."
        path="/tools/xi-builder"
      />
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Starting XI Builder' }]} />
          <span className="eyebrow">Tools / starting XI</span>
          <h1 className={styles.heroTitle}>Your XI. Your argument.</h1>
          <p className={styles.heroLede}>
            Choose a formation, pick eleven players, then save or export the result. Any player can fill any role; recommendations help without locking you in. {club ? `Club filter: ${club.name}.` : 'Start from a saved lineup or a blank pitch.'}
          </p>
        </div>
      </section>
      <div className="container">
        <LineupBuilder key={club?.id || 'custom'} mode="xi" initial={initial} storageKey={STORAGE_KEYS.xi} defaultTitle="My FootyCompass XI" />
      </div>
    </>
  );
}
