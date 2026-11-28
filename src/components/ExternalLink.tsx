import type { AnchorHTMLAttributes } from 'react';
import { luna } from '../data/luna';

export function ExternalLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> ({luna.ui.newTab})</span></a>;
}
