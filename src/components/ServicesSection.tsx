import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BRAND_INFO,
  POSTER_HIGHLIGHTS,
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategoryId,
} from '../data/services';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

type FilterOption = 'all' | ServiceCategoryId;

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [posterFailed, setPosterFailed] = useState(false);

  const visibleCategories =
    activeFilter === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section
      id="services"
      className="border-b border-white/10 bg-[#101014] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Asymmetric Poster + Core Protection Highlights */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 flex">
            <div className="relative w-full overflow-hidden rounded-lg border border-white/10 bg-[#15151A]">
              {!posterFailed ? (
                <img
                  src={BRAND_INFO.images.brandPoster}
                  alt="Auto Brews Detailing Studio poster showing signature services including PPF, nano ceramic sun films, ceramic coating, detailing, seat covers, and 7D foot mats"
                  referrerPolicy="no-referrer"
                  onError={() => setPosterFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center p-8 text-center">
                  <p className="font-display text-2xl font-semibold text-white">
                    auto <span className="text-[#F5D012]">brews</span>
                  </p>
                  <p className="mt-2 text-sm text-zinc-400">
                    {BRAND_INFO.tagline}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#F5D012]">
              Complete Detailing Menu
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-tight text-white text-balance">
              Every service your vehicle needs under one roof.
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-zinc-300">
              From anti-glare windshield polishing and under-chassis coatings to
              multi-year ceramic, graphene, borophene, and self-healing PPF
              protection, our detailing team restores and preserves every surface
              with care.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-white/10 pt-6 sm:grid-cols-2">
              {POSTER_HIGHLIGHTS.map((highlight, idx) => (
                <div
                  key={highlight}
                  className="flex items-baseline gap-3 border-b border-white/5 pb-3 text-sm"
                >
                  <span className="text-xs font-medium text-[#F5D012] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-medium text-zinc-100">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Toolbar */}
        <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">
              Service Index
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Select any service below to pre-fill an inquiry.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#17171C] p-1"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D012] ${
                activeFilter === 'all'
                  ? 'bg-[#F5D012] text-[#0B0B0D]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              All Services
            </button>
            {SERVICE_CATEGORIES.map((category) => (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={activeFilter === category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D012] ${
                  activeFilter === category.id
                    ? 'bg-[#F5D012] text-[#0B0B0D]'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                {category.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Service Categories List */}
        <div className="mt-10 space-y-12">
          {visibleCategories.map((category) => {
            const categoryServices = SERVICES.filter(
              (item) => item.category === category.id
            );

            return (
              <div
                key={category.id}
                className="border-t border-white/10 pt-8"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="text-xs font-medium text-[#F5D012] tabular-nums">
                      {category.index} · {categoryServices.length} Services
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-semibold text-white">
                      {category.label}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {category.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                      {categoryServices.map((service) => (
                        <li
                          key={service.id}
                          className="border-b border-white/10"
                        >
                          <button
                            type="button"
                            onClick={() => onSelectService(service.name)}
                            className="group flex min-h-[60px] w-full items-start justify-between gap-3 py-3.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D012]"
                          >
                            <div className="min-w-0">
                              <span className="block text-sm font-medium text-zinc-100 group-hover:text-[#F5D012] transition-colors">
                                {service.name}
                              </span>
                              {service.note && (
                                <span className="mt-0.5 block text-xs leading-snug text-zinc-400">
                                  {service.note}
                                </span>
                              )}
                            </div>
                            <ArrowUpRight
                              className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500 group-hover:text-[#F5D012] transition-colors"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
