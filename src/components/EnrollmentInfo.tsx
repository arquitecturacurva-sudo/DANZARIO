import { luna, whatsappUrl } from '../data/luna';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';
import { activeCampaign } from '../data/campaign';
import { formatPrice } from '../chatbot/campaign';

export function EnrollmentInfo() {
  const { enrollment, julyWorkshop } = luna;

  return <section id="inscripciones" className="enrollment section-space" aria-labelledby="enrollment-title">
    <div className="section-heading">
      <p className="eyebrow">{enrollment.eyebrow}</p>
      <h2 id="enrollment-title">{enrollment.title}</h2>
    </div>
    <p className="enrollment-intro">{enrollment.description}</p>
    <div className="campaign-investment">
      <h3>{enrollment.investmentTitle} · {activeCampaign.label}</h3>
      <ul>{activeCampaign.rates.map((rate) => <li key={rate.audience}><strong>{formatPrice(rate.amountCents)}</strong><div><span>{rate.audienceLabel}</span><small>{rate.datesLabel}</small></div></li>)}</ul>
      <p>{enrollment.rateNote}</p>
    </div>
    <div className="registration-guide">
      <h3>{enrollment.registrationTitle}</h3>
      <ol>{enrollment.steps.map((step) => <li key={step}>{step}</li>)}</ol>
      <p>{enrollment.confirmation}</p>
    </div>
    <div className="policy-list">
      {enrollment.groups.map((group, index) => <details key={group.id} className="policy-group" id={group.id}>
        <summary><span className="policy-number">0{index + 1}</span><span>{group.title}</span><Icon name="chevron" size={16} /></summary>
        <div className="policy-content">
          <ul>{group.items.map((key) => <li key={key}><h3>{enrollment.conditions[key].title}</h3><p>{enrollment.conditions[key].text}</p></li>)}</ul>
          {group.id === 'reservas-pagos' ? <div className="payment-info">
            <p>{enrollment.payment.note}</p>
          </div> : null}
        </div>
      </details>)}
    </div>
    <ExternalLink className="button button-outline enrollment-cta" href={whatsappUrl(enrollment.message)}>{enrollment.cta}<Icon name="whatsapp" size={18} /></ExternalLink>

    <details className="archive-card">
      <summary><span><span className="archive-label">{julyWorkshop.status}</span><span>{julyWorkshop.summary}</span></span><Icon name="chevron" size={17} /></summary>
      <div className="archive-content">
        <p className="archive-notice">{julyWorkshop.note}</p>
        <h3>{julyWorkshop.title}</h3>
        <p className="archive-description">{julyWorkshop.description}</p>
        <dl className="archive-facts">
          <div><dt><Icon name="calendar" size={15} /><span>{luna.workshop.startLabel}</span></dt><dd>{julyWorkshop.start}</dd></div>
          <div><dt><Icon name="clock" size={15} /><span>{julyWorkshop.scheduleLabel}</span></dt><dd>{julyWorkshop.schedule}</dd></div>
          <div><dt><Icon name="pin" size={15} /><span>{julyWorkshop.venue}</span></dt><dd>{julyWorkshop.address}</dd></div>
        </dl>
        <p className="archive-level">{julyWorkshop.level}</p>
        <div className="archive-price"><span>{julyWorkshop.priceLabel}</span><strong>{julyWorkshop.price}</strong></div>
        <ExternalLink className="text-link" href={julyWorkshop.formUrl}>{julyWorkshop.formLabel}<Icon name="arrow" size={15} /></ExternalLink>
        <p className="archive-form-note">{julyWorkshop.formNote}</p>
      </div>
    </details>
  </section>;
}
