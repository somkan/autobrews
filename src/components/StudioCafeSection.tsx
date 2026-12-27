import { Coffee, ShieldCheck, Sparkles, Award } from 'lucide-react';
import { TOTAL_SERVICES_COUNT, WASH_TIERS } from '../data/services';

const STUDIO_PILLARS = [
  {
    icon: Award,
    title: '1 Year of Trusted Operations',
    description:
      'We have successfully completed 1 year of operations with great customer feedback, earning one of the highest rates of repeat customers and referrals in the neighbourhood.',
  },
  {
    icon: Coffee,
    title: 'Relax Inside Our Café',
    description:
      'Skip waiting on a kerb or heading back home between washes. Unwind in our glass-walled café lounge with a view directly onto the illuminated detailing bays.',
  },
  {
    icon: ShieldCheck,
    title: 'Built for Chennai Roads',
    description:
      'High-pressure under chassis cleaning, marine and anti-rust coatings, and IR heat-rejecting nano ceramic films protect against humidity, coastal air, and harsh sunlight.',
  },
];

const STUDIO_FACTS = [
  {
    value: '1 Year',
    label: 'Completed Operations',
    detail: 'Backed by strong customer feedback',
  },
  {
    value: 'High',
    label: 'Repeat & Referral Rate',
    detail: 'Owners returning & referring friends',
  },
  {
    value: String(WASH_TIERS.length).padStart(2, '0'),
    label: 'Car Wash Tiers',
    detail: 'Crystal, Diamond & Platinum',
  },
  {
    value: String(TOTAL_SERVICES_COUNT),
    label: 'Studio Services',
    detail: 'Wash, detailing, protection & accessories',
  },
];

export function StudioCafeSection() {
  return (
    <section
      id="studio-cafe"
      className="border-b border-white/10 bg-[#0B0B0D] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Highlighted 1-Year Milestone Statement */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-[#F5D012]">
              One Year Milestone · Padur, Chennai
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.3vw,2.75rem)] font-semibold leading-tight tracking-tight text-white text-balance">
              1 year of operations built on repeat customers and referrals.
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-zinc-300">
              We have successfully completed 1 year of operations with great
              customer feedback and have one of the highest repeat customer and
              referral rates. Every visit combines careful workmanship in our
              bays with a comfortable pause in our café.
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <div className="flex items-start gap-3 text-sm text-zinc-300 lg:max-w-xs">
              <Sparkles
                className="mt-0.5 h-5 w-5 shrink-0 text-[#F5D012]"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                From daily Crystal washes to 5-year self-healing graphene and
                PPF installations, customers trust us with their vehicles again
                and again.
              </p>
            </div>
          </div>
        </div>

        {/* Clean 4-Column Factual Summary Row */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 border-b border-white/10 py-12 lg:grid-cols-4">
          {STUDIO_FACTS.map((fact) => (
            <div key={fact.label}>
              <p className="font-display text-3xl font-semibold tracking-tight text-white tabular-nums">
                {fact.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#F5D012]">
                {fact.label}
              </p>
              <p className="mt-1 text-xs text-zinc-400">{fact.detail}</p>
            </div>
          ))}
        </div>

        {/* Three Studio Experience Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {STUDIO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex flex-col">
                <Icon
                  className="h-5 w-5 text-[#F5D012]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
