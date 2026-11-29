import { useState } from 'react';
import { Button } from '../ui/Button.jsx';

export default function ShareResult({ text, label = 'Share result' }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'FootyCompass', text, url: window.location.href });
        return;
      }
      await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy your result', `${text}\n${window.location.href}`);
    }
  }

  return <Button type="button" variant="ghost" onClick={share} aria-live="polite">{copied ? 'Copied to clipboard' : label}</Button>;
}
