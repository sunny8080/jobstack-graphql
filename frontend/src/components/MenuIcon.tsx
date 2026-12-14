import type { ReactNode } from 'react';

export default function MenuIcon({ close }: { close: boolean }) {
  const paths: Record<string, ReactNode> = {
    close: <path d="m18 6-12 12M6 6l12 12" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  };
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[close ? 'close' : 'menu']}
    </svg>
  );
}
