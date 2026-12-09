import { luna, whatsappUrl } from './data/luna';
import { Chatbot } from './components/Chatbot';
import { ExternalLink } from './components/ExternalLink';
import { Icon } from './components/Icon';
import { Img } from './components/Img';
import { Testimonials } from './components/Testimonials';
import { EnrollmentInfo } from './components/EnrollmentInfo';
import { activeCampaign } from './data/campaign';
import { officialFormUrl } from './chatbot/campaign';

export default function App() {
  const registrationUrl = officialFormUrl(activeCampaign) ?? whatsappUrl(luna.workshop.message);
  return <div className="ohf luna-theme">
    <a className="skip-link" href="#clases">{luna.ui.skip}</a>
    <div className="site-shell">
      <header className="profile">
        <div className="topline"><a className="wordmark" href="#inicio" aria-label="Luna Carrasco, inicio">luna<span>✧</span></a><span className="location-label"><span />{luna.location}</span></div>
        <div id="inicio" className="profile-content">
          <div className="hero-collage">
            <Img src={luna.images.workshop} alt={luna.visual.heroPhotoAlt} variant="dancer" className="hero-portrait" priority />
            <p className="hero-eyebrow">{luna.visual.label}</p>
            <h1 aria-label={luna.name}><span className="hero-firstname">{luna.visual.firstName}</span><span className="hero-lastname">{luna.visual.lastName}</span></h1>
            <span className="hero-star" aria-hidden="true">✧</span>
            <p className="hero-handwriting">{luna.visual.handwritten}</p>
            <span className="hero-side-note">{luna.visual.women}</span>
          </div>
          <div className="profile-identity"><div className="avatar-wrap"><Img src={luna.images.avatar} alt="Luna Carrasco" variant="avatar" priority /><span className="avatar-spark"><Icon name="spark" size={16} /></span></div>
          <ExternalLink className="profile-handle" href={luna.instagram}>{luna.handle}<Icon name="arrow" size={12} /></ExternalLink>
          </div>
          <p className="profile-roles">{luna.roles}</p>
          <p className="profile-quote">{luna.quote}</p>
          <div className="social-links" aria-label="Redes sociales">
            <ExternalLink href={luna.instagram} aria-label="Luna en Instagram"><Icon name="instagram" size={17} /><span>{luna.socials.instagram}</span></ExternalLink>
            <ExternalLink href={whatsappUrl()} aria-label="Escribir a Luna por WhatsApp"><Icon name="whatsapp" size={18} /><span>{luna.socials.whatsapp}</span></ExternalLink>
            {luna.tiktok ? <ExternalLink href={luna.tiktok}><Icon name="tiktok" size={16} />{luna.socials.tiktok}</ExternalLink> : <span className="social-soon" aria-label={`TikTok: ${luna.socials.soon}`}><Icon name="tiktok" size={16} /><span>{luna.socials.tiktok}<small>{luna.socials.soon}</small></span></span>}
          </div>
        </div>
        <nav className="section-nav" aria-label="En esta página">{luna.nav.map((item, index) => <a href={item.href} key={item.href}><span className="nav-number">0{index + 1}</span>{item.label}</a>)}</nav>
        <div className="brand-strip" aria-hidden="true">{luna.visual.strip.map((word) => <span key={word}>{word}<span>✦</span></span>)}</div>
      </header>

      <main>
        <section id="clases" className="classes section-space" aria-labelledby="classes-title">
          <div className="section-heading"><p className="eyebrow">{luna.sections.classesNote}</p><h2 id="classes-title">{luna.sections.classes}</h2><span className="heading-star" aria-hidden="true">✧</span></div>
          <article className="workshop-card reveal">
            <div className="workshop-art"><div className="workshop-art-copy"><p className="eyebrow">{luna.visual.workshopKicker}</p><p className="dance-title">{luna.visual.workshopTitle}<br /><span>{luna.visual.workshopAccent}</span></p><span className="art-caption">{luna.visual.monthlyClasses} · {luna.workshop.level}</span></div><span className="art-edition">{luna.workshop.artYear}<span>VERANO</span></span></div>
            <div className="workshop-body"><div className="workshop-meta"><span className="eyebrow">{luna.workshop.months}</span><span className="level-tag">{luna.workshop.level}</span></div>
              <h3>{luna.workshop.title}</h3><p className="workshop-subtitle">{luna.workshop.subtitle}</p>
              <ul className="class-details"><li><Icon name="calendar" size={16} />{luna.workshop.startLabel} {luna.workshop.start}</li><li><Icon name="clock" size={16} />{luna.workshop.days} · {luna.visual.monthlyClasses}</li><li><Icon name="pin" size={16} />{luna.workshop.address}</li></ul>
              <div className="workshop-schedules"><p className="eyebrow">{luna.workshop.schedulesLabel}</p><ul>{luna.workshop.schedules.map((slot) => <li key={slot.id}><strong>{slot.time}</strong><span>{slot.level}</span></li>)}</ul></div>
              <div className="soldout"><span />{luna.workshop.badge}</div>
              <ExternalLink href={registrationUrl} className="ohf-btn-accent button button-primary">{officialFormUrl(activeCampaign) ? luna.chat.formCta : luna.workshop.cta}<Icon name="arrow" size={17} /></ExternalLink>
              <a className="workshop-terms-link" href="#inscripciones">{luna.enrollment.termsLink}<Icon name="chevron" size={12} /></a>
            </div>
          </article>

          <div className="experience-note"><span aria-hidden="true">♡</span><p className="eyebrow">{luna.visual.experienceLabel}</p><h3>{luna.visual.experienceTitle}</h3><p>{luna.visual.experienceCopy}</p></div>

          <article className="coaching-card glass-card reveal"><div className="coaching-decoration" aria-hidden="true">✧</div><p className="eyebrow">{luna.coaching.eyebrow}</p><h3>{luna.coaching.title}</h3><p className="card-description">{luna.coaching.description}</p><div className="coaching-bottom"><span className="micro-label">{luna.coaching.tag}</span><span className="coaching-number" aria-hidden="true">1:1</span></div><ExternalLink className="button button-outline" href={whatsappUrl(luna.coaching.message)}>{luna.coaching.cta}<Icon name="arrow" size={17} /></ExternalLink></article>

          <article className="dropin-card glass-card reveal"><div className="dropin-top"><div className="date-tile"><strong>{luna.dropIn.day}</strong><span>{luna.dropIn.month}</span></div><div><p className="eyebrow">{luna.dropIn.date}</p><h3>{luna.dropIn.title}</h3><p className="dropin-time">{luna.dropIn.time}</p></div></div><div className="dropin-location"><span><Icon name="pin" size={15} />{luna.dropIn.location}</span><span>{luna.dropIn.locationNote}</span></div><ExternalLink href={whatsappUrl(luna.dropIn.message)} className="text-link">{luna.dropIn.cta}<Icon name="arrow" size={16} /></ExternalLink></article>

          <article className="private-card glass-card reveal"><span className="private-icon"><Icon name="spark" size={24} /></span><div><h3>{luna.privateClass.title}</h3><p>{luna.privateClass.description}</p><ExternalLink href={whatsappUrl(luna.privateClass.message)} className="text-link">{luna.privateClass.cta}<Icon name="arrow" size={14} /></ExternalLink></div></article>
        </section>

        <EnrollmentInfo />

        <Testimonials />

        <section id="contenido" className="content-section section-space" aria-labelledby="content-title"><div className="section-heading"><p className="eyebrow">{luna.sections.contentNote}</p><h2 id="content-title">{luna.sections.content}</h2></div><div className="reel-grid">{luna.reels.map((reel, index) => <ExternalLink key={reel.title} href={luna.instagram} className={`reel reel-${reel.variant}`} aria-label={`${reel.title}, ver perfil de Instagram`}><Img src={reel.image} alt="" variant={reel.variant} /><span className="reel-top"><Icon name="instagram" size={15} /><span>0{index + 1}</span></span><span className="reel-play"><Icon name="play" size={20} /></span><span className="reel-caption"><small>{reel.category}</small><strong>{reel.title}</strong></span></ExternalLink>)}</div><p className="reel-disclaimer">{luna.reelDisclaimer}</p><ExternalLink href={luna.instagram} className="instagram-link">{luna.sections.contentLink}<Icon name="arrow" size={14} /></ExternalLink></section>

        <section className="travels section-space" aria-labelledby="travels-title"><p className="eyebrow">{luna.sections.travelsNote}</p><h2 id="travels-title">{luna.sections.travels}</h2><p className="travels-description">{luna.sections.travelsDescription}</p><ul className="travel-chips">{luna.travels.map((travel) => <li key={travel.place}><span>{travel.code}</span>{travel.place}<Icon name="globe" size={14} /></li>)}</ul></section>
      </main>
      <footer><span className="footer-star" aria-hidden="true">✧</span><p className="footer-message">{luna.footer.message}</p><p>{luna.footer.credit}</p><span className="footer-prototype">{luna.footer.prototype}</span></footer>
    </div>
    <Chatbot />
  </div>;
}
