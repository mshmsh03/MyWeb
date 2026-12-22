'use client';

import { useEffect, useState } from 'react';
import { useIsland } from '@/components/useNearView';

// Shows the server-rendered viewer (its children) until the visitor is about
// a screen away, then fetches the working one and puts it in its place. Its
// code is a chunk of its own, so the home page does not carry it up front.
// If that chunk cannot be fetched, the static version simply stays.
//
// A link carrying data-site="bv" opens the viewer on that site. It is listened
// for here because it can be pressed before the working viewer has arrived.
export default function ViewerIsland({ children, ...props }) {
  const [ref, Live] = useIsland(() => import('./ViewerLive'));
  const [asked, setAsked] = useState(undefined);

  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.('a[data-site]');
      if (link) setAsked(link.dataset.site);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return <div ref={ref}>{Live ? <Live key={asked} firstSite={asked} {...props} /> : children}</div>;
}
