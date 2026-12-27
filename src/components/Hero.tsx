import { useState } from 'react';
import { ArrowDownRight, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/services';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#0B0B0D]"
    >
      <div className="relative min-h-[600px] lg:min-h-[680px] flex items-end">
        {!imgFailed ? (
          <img
            src={BRAND_INFO.images.studioExterior}
            alt="Auto Brews Detailing Studio and cozy café illuminated at dusk in Padur, Chennai"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#1f2330,#0b0b0d_70%)]"
          />
        )}

        {/* Measured scrim ensuring crisp WCAG AA+ legibility over dusk studio photo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/72 to-[#0B0B0D]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/90 via-[#0B0B0D]/45 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-28 lg:px-8 lg:pb-20 lg:pt-36">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#F5D012] tracking-wide">
              Detailing Studio &amp; Café · Padur, Chennai
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-white text-balance">
              Clean cars. Cozy café.
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-zinc-200 sm:text-lg">
              {BRAND_INFO.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#F5D012] px-6 py-3 text-sm font-semibold text-[#0B0B0D] whitespace-nowrap shrink-0 hover:bg-[#E5C10B] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D012]"
              >
                Book a Service
              </button>

              <a
                href="#services"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2 text-sm font-medium text-white border-b border-white/40 hover:border-[#F5D012] hover:text-[#F5D012] whitespace-nowrap shrink-0 transition-colors duration-150"
              >
                Explore full service menu
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-5 text-sm text-zinc-300">
              <span>{BRAND_INFO.carWashHighlight}</span>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#F5D012] transition-colors tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#F5D012]" aria-hidden="true" />
                {BRAND_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <span>{BRAND_INFO.address}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
