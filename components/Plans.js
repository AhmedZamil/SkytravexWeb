import Link from 'next/link';
import SectionHead from './SectionHead';
import Icon from './Icons';
import { plans } from '@/lib/plans';

// Three SkyTravex plans. "compact" is the home page version: highlights only.
export default function Plans({ compact = false, heading = true }) {
  return (
    <section className="section plans" id="pricing" aria-labelledby="plans-title">
      <div className="wrap">
        {heading ? (
          <SectionHead
            id="plans-title"
            label="Plans and pricing"
            line="Pick how much of the platform"
            accent="you want us to build."
            text="Three ways to launch, one flat monthly fee and nothing per ticket. Prices are in Bangladeshi taka."
          />
        ) : (
          <h2 id="plans-title" className="sr-only">
            SkyTravex plans
          </h2>
        )}

        <ul className="plan-grid">
          {plans.map((plan, index) => (
            <li key={plan.id} className={`plan-card${plan.featured ? ' is-main' : ''}`} data-reveal style={{ '--i': index }}>
              <p className="plan-tag">{plan.tag}</p>
              <h3>{plan.name}</h3>
              <p className="plan-best">{plan.best}</p>

              <div className="plan-price">
                <p>
                  <b>{plan.setup}</b>
                  <span>{plan.setupNote}</span>
                </p>
                <p>
                  <b>+ {plan.monthly}</b>
                  <span>{plan.monthlyNote}</span>
                </p>
              </div>

              <ul className="plan-list">
                {(compact ? plan.highlights : plan.features).map((item) => (
                  <li key={item}>
                    <Icon name="check" size={14} strokeWidth={2.2} />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href={compact ? '/pricing' : `/contact?scope=${encodeURIComponent(plan.name)}`}
                className={`btn${plan.featured ? ' btn-primary chase' : ''}`}
              >
                {compact ? 'See full plan' : plan.cta}
              </Link>
            </li>
          ))}
        </ul>

        <p className="price-promise" data-reveal>
          <Icon name="shield" size={18} />
          No per-ticket fee and no share of your revenue goes to SkyTravex.
        </p>

        {compact ? (
          <div className="center-actions" data-reveal>
            <Link href="/pricing" className="btn">
              Compare plans and API options
            </Link>
            <Link href="/demo" className="btn btn-primary chase">
              Get a quote
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
