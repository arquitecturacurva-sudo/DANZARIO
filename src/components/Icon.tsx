import type { CSSProperties, ReactNode } from 'react';

export type IconName = 'arrow' | 'instagram' | 'whatsapp' | 'tiktok' | 'pin' | 'clock' | 'calendar' | 'spark' | 'chevron' | 'play' | 'close' | 'send' | 'chat' | 'globe';
const paths: Record<IconName, ReactNode> = {
  arrow: <><path d="M5 19 19 5M5 5h14v14" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  whatsapp: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.8 7.3L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="m8.5 7.5 1.4 2-1 1.2c.7 1.4 1.8 2.5 3.3 3.2l1.1-1 2.2 1.4c0 2.7-3.1 2.2-5.7.3-2.7-2-4-5.4-1.3-7.1Z" /></>,
  tiktok: <><path d="M14 3v12.5a4.5 4.5 0 1 1-4-4.5M14 3c.5 3 2.5 5 6 5" /></>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4m10-4v4M3 11h18m-14 4h3" /></>,
  spark: <><path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3Z" /></>,
  chevron: <path d="m9 5 7 7-7 7" />,
  play: <path d="m9 5 10 7-10 7Z" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  send: <><path d="m3 3 19 9-19 9 4-9Z" /><path d="M7 12h15" /></>,
  chat: <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9 9 0 0 1-4-.9L3 21l1.6-5A8.5 8.5 0 1 1 21 11.5Z" />,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
};

export function Icon({ name, size = 20, style }: { name: IconName; size?: number; style?: CSSProperties }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}>{paths[name]}</svg>;
}
