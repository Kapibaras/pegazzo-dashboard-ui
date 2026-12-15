import * as React from 'react';

/**
 * Same condition as the Tailwind `lg:` variant (`width >= 64rem`), negated. Do not rewrite it as `max-width: 1023px`:
 * fractional viewport widths (OS scaling, zoom) would match neither query and leave the sidebar toggle dead.
 */
const MOBILE_QUERY = '(width < 64rem)';

const subscribe = (onChange: () => void) => {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
};

const getSnapshot = () => window.matchMedia(MOBILE_QUERY).matches;

const getServerSnapshot = () => false;

export function useIsMobile() {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
