import { ArrowUpRight } from 'lucide-react';
import { WASH_TIERS } from '../data/services';

interface WashTiersSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function WashTiersSection({ onSelectService }: WashTiersSectionProps) {
  return (
    <section
      id="wash-tiers"
      className="border-b border-white/10 bg-[#0B0B0D] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-zinc-400">
              Signature Car Wash
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight text-white text-balance">
              Three wash tiers tailored to how you drive.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Every wash is performed in our illuminated detailing bays with
            paint-safe chemistry and optional under-chassis cleaning.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WASH_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`flex flex-col justify-between rounded-lg p-7 transition-colors duration-150 ${
                tier.featured
                  ? 'bg-[#17171C] border border-[#F5D012]/45'
                  : 'bg-[#131317] border border-white/10 hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="font-display text-2xl font-semibold text-white">
                    {tier.name}
                  </span>
                  <span className="text-xs font-medium text-zinc-400 tabular-nums">
                    Tier {tier.index}
                  </span>
                </div>

                <p className="mt-4 text-sm font-medium text-[#F5D012]">
                  {tier.focus}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {tier.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-zinc-300">
                  {tier.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#F5D012]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(`${tier.name} Car Wash`)}
                className={`mt-8 inline-flex min-h-[44px] w-full items-center justify-between rounded-md px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D012] ${
                  tier.featured
                    ? 'bg-[#F5D012] text-[#0B0B0D] hover:bg-[#E5C10B]'
                    : 'bg-white/5 text-white border border-white/15 hover:border-[#F5D012] hover:text-[#F5D012]'
                }`}
              >
                <span>Inquire about {tier.name}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
