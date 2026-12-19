import { Check } from 'lucide-react';
import { pricingPlans } from '../data/pricing';

export default function Pricing() {
  const choosePlan = (planId: string) => {
    window.dispatchEvent(
      new CustomEvent('open-project-dialog', { detail: { plan: planId } })
    );
  };

  return (
    <section id="pricing" className="pricing-section">
      <div className="pricing-header">
        <p className="pricing-eyebrow">
          <span className="project-dot" /> PRICING
        </p>
        <h2>
          Choose your <span>level.</span>
        </h2>
        <p>One-time payment. No hidden fees. Built to get you clients, not just look good.</p>
      </div>

      <div className="pricing-grid">
        {pricingPlans.map((plan) => (
          <article
            key={plan.id}
            className={`pricing-card ${plan.featured ? 'featured' : ''}`}
          >
            {plan.featured && <div className="pricing-badge">MOST PICKED</div>}

            <p className="pricing-level">{plan.level}</p>
            <h3>{plan.name}</h3>
            <p className="pricing-desc">{plan.description}</p>

            <div className="pricing-price">
              <span>$</span>{plan.price}
            </div>
            <p className="pricing-onetime">one-time</p>

            <div className="pricing-progress">
              <div style={{ width: `${plan.progress}%` }} />
            </div>

            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <span><Check size={13} strokeWidth={3} /></span>
                  {feature}
                </li>
              ))}
            </ul>

            <button onClick={() => choosePlan(plan.id)}>
              {plan.cta}
            </button>
          </article>
        ))}
      </div>

      <p className="pricing-note">
        Need something custom? <button onClick={() => choosePlan('custom')}>Let&apos;s talk →</button>
      </p>
    </section>
  );
}
