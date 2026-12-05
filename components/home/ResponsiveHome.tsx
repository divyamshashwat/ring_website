'use client';

import { useLayoutEffect, useState, type ReactNode } from 'react';

const DESKTOP = '(min-width: 820px)';

/**
 * Phones get a home page of their own: no WebGL at all, built for the small
 * screen. Larger screens get the full 3D home page. The server renders the
 * phone version (search engines index mobile-first); a wide screen swaps to
 * the 3D version before its first paint, behind the loading screen.
 */
export default function ResponsiveHome({ desktop, mobile }: { desktop: ReactNode; mobile: ReactNode }) {
  const [wide, setWide] = useState(false);
  useLayoutEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const update = () => setWide(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return <>{wide ? desktop : mobile}</>;
}
