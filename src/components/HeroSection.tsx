import { useState } from 'react';
import { HERO_IMAGE_PATH } from '../data/lifelineData';

interface HeroSectionProps {
  onExploreCompanies: () => void;
  onExploreStory: () => void;
}

export function HeroSection({
  onExploreCompanies,
  onExploreStory,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0C1F3A] text-white"
    >
      {/* Background photographic layer with measured navy atmospheric scrim */}
      <div className="absolute inset-0 pointer-events-none">
        {!imageError && (
          <img
            src={HERO_IMAGE_PATH}
            alt="Lifeline Group pharmaceutical glass corridor and laboratory inspection facility"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center opacity-40"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#081529]/95 via-[#0C1F3A]/85 to-[#0C1F3A]/65"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 py-20 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          {/* Eyebrow with gold horizontal rule matching reference */}
          <div className="mb-7 flex items-center gap-3.5">
            <span
              className="inline-block h-[1.5px] w-7 bg-[#CCA656]"
              aria-hidden="true"
            />
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.2em] text-[#CCA656] uppercase">
              A FAMILY OF COMPANIES SINCE 2001 · DHAKA
            </p>
          </div>

          <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.9rem)] font-normal leading-[1.09] tracking-[-0.015em] text-white [text-wrap:balance]">
            Serving Bangladesh&apos;s health industry for a generation
          </h1>

          <p className="mt-6 max-w-2xl text-[16px] sm:text-[18px] leading-[1.65] text-slate-200/90">
            Lifeline Group brings together specialist businesses in
            pharmaceutical packaging, animal feed supply and healthcare, built on
            long relationships with manufacturers, partners and families across
            the country.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreCompanies}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-[2px] bg-[#B68F40] px-7 py-3 text-[12px] font-semibold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9C7830] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              OUR COMPANIES
            </button>

            <button
              type="button"
              onClick={onExploreStory}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-[2px] border border-white/30 bg-[#0C1F3A]/40 px-7 py-3 text-[12px] font-semibold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCA656]"
            >
              OUR STORY
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
