export function absoluteUrl(path, params = {}) {
  if (typeof window === 'undefined') return path;
  const url = new URL(path, window.location.origin);
  Object.entries(params).forEach(([key, value]) => {
    if (value != null && value !== '') url.searchParams.set(key, value);
  });
  return url.toString();
}

export async function copyOrShare({ title, text, url }) {
  if (typeof navigator === 'undefined') return 'failed';
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch (error) {
      if (error?.name === 'AbortError') return 'cancelled';
    }
  }
  try {
    if (!navigator.clipboard) return 'failed';
    await navigator.clipboard.writeText(`${text}\n${url}`);
    return 'copied';
  } catch {
    return 'failed';
  }
}

export function shareNote(status) {
  if (status === 'shared') return 'Shared.';
  if (status === 'copied') return 'Copied to the clipboard.';
  if (status === 'cancelled') return '';
  if (status === 'failed') return 'Copy the result from the address bar or your share sheet.';
  return '';
}
