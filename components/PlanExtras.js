import Link from 'next/link';
import SectionHead from './SectionHead';
import Icon from './Icons';
import { plans, planRows, roadmapSteps, apiOptions, apiFeatures, planNotes } from '@/lib/plans';

export function PlanCompare() {
  return (
    <section className="section plan-compare" aria-labelledby="pc-title">
      <div className="wrap">
        <SectionHead id="pc-title" label="Compare" line="What each plan" accent="includes." />
        <div className="pc-table" role="table" aria-label="Compare SkyTravex plans" data-reveal>
          <div className="pc-row pc-head" role="row">
            <span role="columnheader">Feature</span>
            {plans.map((plan) => (
              <span role="columnheader" key={plan.id} className={plan.featured ? 'is-main' : undefined}>
                {plan.name.replace('SkyTravex ', '')}
              </span>
            ))}
          </div>
          {planRows.map(([label, ...cells]) => (
            <div className="pc-row" role="row" key={label}>
              <span role="rowheader" className="pc-label">
                {label}
              </span>
              {cells.map((cell, i) => (
                <span role="cell" key={`${label}-${i}`} data-col={plans[i].name.replace('SkyTravex ', '')}>
                  {cell}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PlanRoadmap() {
  return (
    <section className="section roadmap" aria-labelledby="rm-title">
      <div className="wrap">
        <SectionHead
          id="rm-title"
          label="SkyTravex Command"
          line="Your road map,"
          accent="five milestones."
          text="Your team and ours agree the road map together. You pay per milestone, and every step is signed off before the next begins. This is an example."
        />
        <ol className="rm-track" data-watch>
          <span className="rm-line" aria-hidden="true" />
          {roadmapSteps.map((step, index) => (
            <li key={step.name} className="rm-step" style={{ '--i': index }}>
              <span className="rm-dot" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="rm-foot" data-reveal>
          <Icon name="shield" size={18} />
          After go-live: 3 months of free maintenance, then 12 months of maintenance under an NDA.
        </p>
      </div>
    </section>
  );
}

export function ApiPlans() {
  return (
    <section className="section api-plans" id="api" aria-labelledby="api-title">
      <div className="wrap">
        <SectionHead
          id="api-title"
          label="SkyTravex API"
          line="Our engine,"
          accent="inside your software."
          text="Four ways to use the SkyTravex travel engine, whether you build your own site or need us to connect your suppliers."
        />
        <ul className="api-grid">
          {apiOptions.map((option, index) => (
            <li key={option.id} className="api-card" data-reveal style={{ '--i': index }}>
              <h3>{option.name}</h3>
              <p>{option.text}</p>
              <p className="api-price">
                <b>{option.price}</b>
                <span>{option.unit}</span>
              </p>
              <small>{option.extra}</small>
            </li>
          ))}
        </ul>
        <ul className="api-chips" data-reveal>
          {apiFeatures.map((item) => (
            <li key={item}>
              <Icon name="check" size={13} strokeWidth={2.4} />
              {item}
            </li>
          ))}
        </ul>
        <div className="center-actions" data-reveal>
          <Link href="/contact?scope=SkyTravex%20API" className="btn btn-primary chase">
            Talk to us about the API
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PlanNotes() {
  return (
    <section className="section plan-notes" aria-labelledby="pn-title">
      <div className="wrap">
        <h2 id="pn-title" className="sr-only">
          Billing notes
        </h2>
        <ul className="pn-list" data-reveal>
          {planNotes.map((note) => (
            <li key={note}>
              <Icon name="check" size={14} strokeWidth={2.2} />
              {note}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
