import { BRAND_INFO } from '../data/services';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0B0D] py-12">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#top"
              className="font-display text-xl font-semibold tracking-tight text-white"
            >
              auto <span className="text-[#F5D012]">brews</span>
            </a>
            <p className="mt-1.5 text-sm text-zinc-400">
              {BRAND_INFO.tagline} · {BRAND_INFO.subtitle}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-400"
          >
            <a href="#wash-tiers" className="hover:text-white transition-colors">
              Wash Tiers
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#studio-cafe" className="hover:text-white transition-colors">
              The Café
            </a>
            <a href="#visit" className="hover:text-white transition-colors">
              Visit
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.displayName}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{BRAND_INFO.address}</span>
            <span aria-hidden="true">·</span>
            <a
              href={BRAND_INFO.phoneHref}
              className="text-zinc-300 hover:text-[#F5D012] transition-colors tabular-nums"
            >
              {BRAND_INFO.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
