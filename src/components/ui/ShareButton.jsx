import { useState } from 'react';
import { Button } from './Button.jsx';

export default function ShareButton({ title, text, path, label = 'Share' }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = `${window.location.origin}${path || window.location.pathname}`;
    const payload = { title, text, url };
    try {
      if (navigator.share) {
        await navigator.share(payload);
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // If the clipboard is unavailable, select the URL in a prompt as a last resort.
      window.prompt('Copy this link', url);
    }
  }

  return (
    <Button type="button" variant="ghost" size="sm" onClick={share} aria-live="polite">
      {copied ? 'Link copied' : label}
    </Button>
  );
}
