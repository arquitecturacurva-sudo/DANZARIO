import { luna, whatsappUrl } from '../data/luna';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';
import { activeCampaign } from '../data/campaign';
import { formatPrice } from '../chatbot/campaign';

export function EnrollmentInfo() {
  const { enrollment } = luna;

  return <details id="inscripciones" className="workshop-enrollment">
    <summary><span>{enrollment.title}</span><Icon name="chevron" size={16} /></summary>
    <div className="enrollment-content">
    <p className="enrollment-intro">{enrollment.description}</p>
    <div className="campaign-investment">
      <h4>{enrollment.investmentTitle} · {activeCampaign.label}</h4>
      <ul>{activeCampaign.rates.map((rate) => <li key={rate.audience}><strong>{formatPrice(rate.amountCents)}</strong><div><span>{rate.audienceLabel}</span><small>{rate.datesLabel}</small></div></li>)}</ul>
      <p>{enrollment.rateNote}</p>
    </div>
    <div className="registration-guide">
      <h4>{enrollment.registrationTitle}</h4>
      <ol>{enrollment.steps.map((step) => <li key={step}>{step}</li>)}</ol>
      <p>{enrollment.confirmation}</p>
    </div>
    <div className="policy-list">
      {enrollment.groups.map((group, index) => <details key={group.id} className="policy-group" id={group.id}>
        <summary><span className="policy-number">0{index + 1}</span><span>{group.title}</span><Icon name="chevron" size={16} /></summary>
        <div className="policy-content">
          <ul>{group.items.map((key) => <li key={key}><h4>{enrollment.conditions[key].title}</h4><p>{enrollment.conditions[key].text}</p></li>)}</ul>
          {group.id === 'reservas-pagos' ? <div className="payment-info">
            <p>{enrollment.payment.note}</p>
          </div> : null}
        </div>
      </details>)}
    </div>
    <ExternalLink className="button button-outline enrollment-cta" href={whatsappUrl(enrollment.message)}>{enrollment.cta}<Icon name="whatsapp" size={18} /></ExternalLink>

    </div>
  </details>;
}
