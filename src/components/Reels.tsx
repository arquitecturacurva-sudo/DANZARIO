import { useEffect, useState } from 'react';
import { luna } from '../data/luna';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';
import { Img } from './Img';

type Reel = { slot: number; title: string; category: string; href: string; image?: string };

export function Reels() {
  const [items, setItems] = useState<readonly Reel[]>(luna.reels);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/reels', { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => { if (Array.isArray(data)) setItems(data); })
      .catch(() => { /* Keep the local selection while the sheet is unavailable. */ });
    return () => controller.abort();
  }, []);

  return <section id="contenido" className="content-section section-space" aria-labelledby="content-title">
    <div className="section-heading">
      <p className="eyebrow">{luna.sections.contentNote}</p>
      <h2 id="content-title">{luna.sections.content}</h2>
    </div>
    <div className="reel-grid">{items.map(reel => {
      const variant = luna.reels[reel.slot - 1].variant;
      const cover = reel.image || luna.reels.find(item => item.href === reel.href)?.image;
      return <ExternalLink key={reel.slot} href={reel.href} className={`reel reel-${variant}`} aria-label={`${reel.title}, ver reel en Instagram`}>
        <Img src={cover} alt="" variant={variant} />
        <span className="reel-top"><Icon name="instagram" size={15} /><span>0{reel.slot}</span></span>
        <span className="reel-play"><Icon name="play" size={20} /></span>
        <span className="reel-caption"><small>{reel.category}</small><strong>{reel.title}</strong></span>
      </ExternalLink>;
    })}</div>
    <ExternalLink href={luna.instagram} className="instagram-link">{luna.sections.contentLink}<Icon name="arrow" size={14} /></ExternalLink>
  </section>;
}
