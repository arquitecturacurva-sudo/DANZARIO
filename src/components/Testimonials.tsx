import { useRef, useState } from 'react';
import { luna } from '../data/luna';
import { Icon } from './Icon';
import { Img } from './Img';

export function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);

  function goTo(index: number) {
    const next = (index + luna.testimonials.length) % luna.testimonials.length;
    const item = track.current?.children[next] as HTMLElement | undefined;
    if (item) track.current?.scrollTo({ left: item.offsetLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return <section id="testimonios" className="testimonials section-space" aria-labelledby="testimonials-title">
    <div className="section-heading"><p className="eyebrow">{luna.sections.testimonialsNote}</p><h2 id="testimonials-title">{luna.sections.testimonials}</h2></div>
    <div className="testimonial-track" ref={track} tabIndex={0} aria-label={`${luna.testimonialDisclaimer ? 'Testimonios de ejemplo' : 'Testimonios de alumnas'}: desliza para explorar`} onScroll={() => {
      const container = track.current;
      if (!container) return;
      const children = Array.from(container.children) as HTMLElement[];
      const nearest = children.reduce((best, item, index) => Math.abs(item.offsetLeft - container.scrollLeft) < Math.abs(children[best].offsetLeft - container.scrollLeft) ? index : best, 0);
      setActive(nearest);
    }}>
      {luna.testimonials.map((item, index) => <figure className="testimonial-card" key={item.name} role="group" aria-roledescription="diapositiva" aria-label={`${index + 1} de ${luna.testimonials.length}`}>
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote id={`testimonial-quote-${index}`} className={item.quote.length > 220 && expanded !== index ? 'quote-collapsed' : undefined}>{item.quote}</blockquote>
        {item.quote.length > 220 ? <button className="testimonial-read-more" aria-expanded={expanded === index} aria-controls={`testimonial-quote-${index}`} aria-label={`${expanded === index ? 'Contraer' : 'Leer'} testimonio de ${item.name}`} onClick={() => setExpanded(expanded === index ? null : index)}>{expanded === index ? 'Ver menos' : 'Leer completo'}<Icon name="chevron" size={12} /></button> : null}
        <figcaption>{item.image ? <Img className="testimonial-photo" src={item.image} alt="" /> : <span className="testimonial-avatar">{item.initials}</span>}<span><strong>{item.name}</strong><span>{item.detail}</span></span><Icon name="spark" size={22} /></figcaption>
      </figure>)}
    </div>
    <div className="carousel-controls"><p>{luna.testimonialDisclaimer}</p><div className="carousel-buttons"><button className="icon-button" aria-label={luna.ui.previous} onClick={() => goTo(active - 1)}><Icon name="chevron" size={15} style={{ transform: 'rotate(180deg)' }} /></button><span className="carousel-count" aria-live="polite">{active + 1} / {luna.testimonials.length}</span><button className="icon-button" aria-label={luna.ui.next} onClick={() => goTo(active + 1)}><Icon name="chevron" size={15} /></button></div></div>
  </section>;
}
