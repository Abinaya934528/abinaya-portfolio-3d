import { useEffect, useState } from 'react';

export function useAssetExists(url) {
  const [exists, setExists] = useState(null);

  useEffect(() => {
    let active = true;
    if (!url) {
      setExists(false);
      return;
    }

    fetch(url, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const ct = res.headers.get('content-type') || '';
        setExists(res.ok && !ct.includes('text/html'));
      })
      .catch(() => {
        if (!active) return;
        setExists(false);
      });

    return () => {
      active = false;
    };
  }, [url]);

  return exists;
}
