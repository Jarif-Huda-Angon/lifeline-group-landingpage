import { ArrowRight } from 'lucide-react';
import { PARTNER_PRINCIPALS } from '../data/lifelineData';

interface PartnersSectionProps {
  onPartnerInquiry: () => void;
}

export function PartnersSection({ onPartnerInquiry }: PartnersSectionProps) {
  return (
    <section
      id="partners"
      className="bg-[#0C1F3A] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span
                className="inline-block h-[1.5px] w-6 bg-[#CCA656]"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#CCA656] uppercase">
                Global Principals &amp; Partners
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-normal leading-[1.15] text-white [text-wrap:balance]">
              Long-term international representation built on technical rigor
            </h2>

            <p className="mt-5 text-[15px] leading-[1.7] text-slate-300">
              Global suppliers choose Lifeline Group because we combine
              regulatory literacy in Dhaka with dedicated technical sales teams,
              customs transparency, and multi-year inventory planning.
            </p>

            <button
              type="button"
              onClick={onPartnerInquiry}
              className="mt-8 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[2px] bg-[#B68F40] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9C7830] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Discuss Principal Representation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-px bg-white/15 sm:grid-cols-2">
              {PARTNER_PRINCIPALS.map((partner) => (
                <div
                  key={partner.id}
                  className="flex flex-col justify-between bg-[#0C1F3A] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span>{partner.region}</span>
                      <span className="font-mono tabular-nums text-[#CCA656]">
                        Since {partner.since}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-normal text-white">
                      {partner.name}
                    </h3>
                    <div className="mt-1.5 text-xs font-medium text-[#CCA656]">
                      {partner.sector}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {partner.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
