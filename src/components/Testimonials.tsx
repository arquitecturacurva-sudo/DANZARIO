import { useEffect, useRef, useState } from 'react';
import { luna, type Testimonial } from '../data/luna';
import { Icon } from './Icon';

function ProfilePhoto({ image, initials }: Testimonial) {
  const [failed, setFailed] = useState<string>();
  return <span className="testimonial-avatar" aria-hidden="true">
    {image && image !== failed
      ? <img src={image} alt="" width="44" height="44" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(image)} />
      : <span>{initials}</span>}
  </span>;
}

export function Testimonials() {
  const [selection, setSelection] = useState<Testimonial[] | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function read(url: string): Promise<Testimonial[]> {
      const response = await fetch(url, {
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
      });
      if (!response.ok) throw new Error('No se pudieron cargar los testimonios');
      const items = await response.json();
      if (!Array.isArray(items)) throw new Error('Respuesta inesperada');
      return items;
    }
    read('/api/testimonials')
      .catch(error => {
        if (controller.signal.aborted) throw error;
        return read('/testimonios.json');
      })
      .then(items => { if (!controller.signal.aborted) setSelection(items); })
      .catch(() => { if (!controller.signal.aborted) setSelection([]); });
    return () => controller.abort();
  }, []);

  if (selection?.length) return <Carousel items={selection} />;
  return <section id="testimonios" className="testimonials section-space">
    <p className="eyebrow">{luna.sections.testimonialsNote}</p>
    <h2>{luna.sections.testimonials}</h2>
    <p role="status">{selection ? 'En este momento no hay testimonios disponibles.' : 'Cargando testimonios…'}</p>
  </section>;
}

function Carousel({ items }: { items: readonly Testimonial[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);

  function goTo(index: number) {
    const next = (index + items.length) % items.length;
    const item = track.current?.children[next] as HTMLElement | undefined;
    if (item) track.current?.scrollTo({ left: item.offsetLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return <section id="testimonios" className="testimonials section-space" aria-labelledby="testimonials-title">
    <div className="section-heading"><p className="eyebrow">{luna.sections.testimonialsNote}</p><h2 id="testimonials-title">{luna.sections.testimonials}</h2></div>
    <div className="testimonial-track" ref={track} tabIndex={0} aria-label="Testimonios de alumnas: desliza para explorar" onScroll={() => {
      const container = track.current;
      if (!container) return;
      const children = Array.from(container.children) as HTMLElement[];
      const nearest = children.reduce((best, item, index) => Math.abs(item.offsetLeft - container.scrollLeft) < Math.abs(children[best].offsetLeft - container.scrollLeft) ? index : best, 0);
      setActive(nearest);
    }}>
      {items.map((item, index) => <figure className="testimonial-card" key={index} role="group" aria-roledescription="diapositiva" aria-label={`${index + 1} de ${items.length}`}>
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote id={`testimonial-quote-${index}`} className={item.quote.length > 220 && expanded !== index ? 'quote-collapsed' : undefined}>{item.quote}</blockquote>
        {item.quote.length > 220 ? <button className="testimonial-read-more" aria-expanded={expanded === index} aria-controls={`testimonial-quote-${index}`} aria-label={`${expanded === index ? 'Contraer' : 'Leer'} testimonio de ${item.name}`} onClick={() => setExpanded(expanded === index ? null : index)}>{expanded === index ? 'Ver menos' : 'Leer completo'}<Icon name="chevron" size={12} /></button> : null}
        <figcaption><ProfilePhoto {...item} /><span><strong>{item.name}</strong>{item.detail && <span>{item.detail}</span>}</span><Icon name="spark" size={22} /></figcaption>
      </figure>)}
    </div>
    {items.length > 1 && <div className="carousel-controls"><div className="carousel-buttons"><button className="icon-button" aria-label={luna.ui.previous} onClick={() => goTo(active - 1)}><Icon name="chevron" size={15} style={{ transform: 'rotate(180deg)' }} /></button><span className="carousel-count" aria-live="polite">{active + 1} / {items.length}</span><button className="icon-button" aria-label={luna.ui.next} onClick={() => goTo(active + 1)}><Icon name="chevron" size={15} /></button></div></div>}
  </section>;
}
