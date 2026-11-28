import { useState } from 'react';
import { luna } from '../data/luna';

type Props = { src?: string; alt: string; className?: string; variant?: string; priority?: boolean };

export function Img({ src, alt, className = '', variant = 'violet', priority = false }: Props) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const showImage = src && src !== failedSrc;
  const reference = src === '/img/luna-moodboard.png' ? 'moodboard' : src === '/img/luna-enero-reference.png' ? 'flyer' : undefined;
  return <div className={`image-placeholder image-${variant} ${className}`} data-reference={reference}>
    {showImage ? <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" onError={() => setFailedSrc(src)} /> :
      <span className="placeholder-art" role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
        <span className="art-orbit" /><span className="art-orbit art-orbit-two" />
        {variant === 'avatar' ? <span className="avatar-monogram">{luna.initials}<span>✧</span></span> : <span className="art-star">✧</span>}
      </span>}
  </div>;
}
