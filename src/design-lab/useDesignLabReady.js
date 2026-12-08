import { useEffect } from 'react';

export default function useDesignLabReady(defer = false) {
  useEffect(() => {
    if (defer) return undefined;
    document.body.dataset.ready = 'true';
    window.__FOOTYCOMPASS_READY__ = true;
    return () => {
      delete document.body.dataset.ready;
      delete window.__FOOTYCOMPASS_READY__;
    };
  }, [defer]);
}
