import { useState } from 'react';
import { downloadShareCard } from '../../lib/shareCard.js';
import styles from './flair.module.css';

export default function ShareImageButton({ card, label = 'Download image' }) {
  const [status, setStatus] = useState('');
  async function download() {
    setStatus('Rendering…');
    try {
      await downloadShareCard(card);
      setStatus('Image downloaded.');
    } catch {
      setStatus('Could not render the image.');
    }
  }
  return (
    <>
      <button type="button" onClick={download}>{label}</button>
      {status ? <small className={styles.shareStatus} aria-live="polite">{status}</small> : null}
    </>
  );
}
