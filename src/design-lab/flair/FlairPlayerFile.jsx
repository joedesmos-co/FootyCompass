import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { PlayerFile } from './FlairPlayers.jsx';
import styles from './flair.module.css';

export default function FlairPlayerFile() {
  const [params] = useSearchParams();
  const id = params.get('id') || params.get('player');
  if (!id) {
    return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Player file</span><h1>Choose a player.</h1></div><p>This route opens one sourced career. Start at the atlas if you arrived without a player.</p></div><Link className={styles.loadButton} to="/design-lab/flair/players">Open the player atlas →</Link></section>;
  }
  return <PlayerFile id={id} />;
}
