import Link from 'next/link';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import Plans from '@/components/Plans';
import { PlanCompare, PlanRoadmap, ApiPlans, PlanNotes } from '@/components/PlanExtras';
import QuoteBuilder from '@/components/QuoteBuilder';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';

export const metadata = {
  title: 'Pricing',
  description:
    'SkyTravex plans in Bangladeshi taka: Launch from ৳2,50,000, Connect from ৳4,00,000, Command from ৳12,00,000, plus API options. No per-ticket fee.',
};

const billingFaqs = [
  {
    q: 'Is there a fee on each ticket or booking?',
    a: 'No. SkyTravex does not charge per ticket and does not take a share of your revenue. Suppliers and payment gateways may charge their own fees under your agreements with them.',
  },
  {
    q: 'What does the monthly platform fee cover?',
    a: 'Hosting, monitoring, updates and the support hours listed in your plan. If your volume needs dedicated infrastructure, that is quoted openly before anything changes.',
  },
  {
    q: 'Who owns the domain?',
    a: 'You do. Your domain is registered in your name, and the registration and renewal cost is paid at cost.',
  },
  {
    q: 'How does SkyTravex Command billing work?',
    a: 'Your team and ours agree a road map of five milestones. You pay per milestone, and each one is signed off before the next begins. After go-live you get 3 months of free maintenance, then 12 months of maintenance under an NDA.',
  },
  {
    q: 'How are supplier and API connections priced?',
    a: 'Connect includes one of your own purchased APIs: a GDS or NDC connection, or two aggregators. Further connections are priced once, per API, on the pricing page. The supplier’s own API cost is paid at cost.',
  },
  {
    q: 'Can we upgrade later?',
    a: 'Yes. You can move from Launch to Connect or Command and keep your bookings, agents and data.',
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        label="Pricing"
        line="Pick your plan."
        accent="Nothing per ticket."
        text="A one-time setup, a flat monthly platform fee and the connections you choose. All prices are in Bangladeshi taka."
      >
        <Link href="/demo" className="btn btn-primary chase">
          Get a quote
        </Link>
      </PageHero>

      <Plans heading={false} />
      <PlanCompare />
      <PlanRoadmap />
      <ApiPlans />
      <PlanNotes />

      <section className="section quote-section" aria-labelledby="quote-title">
        <div className="wrap">
          <SectionHead
            id="quote-title"
            label="Build your scope"
            line="Tell us what you sell."
            accent="We will price exactly that."
            text="Tick what you need on day one. The selection travels with your request so the first reply can be specific."
          />
          <QuoteBuilder />
        </div>
      </section>

      <Faq items={billingFaqs} />
      <CtaBand />
    </>
  );
}
