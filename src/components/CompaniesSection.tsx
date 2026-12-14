import { ArrowUpRight, Building2 } from 'lucide-react';
import { useState } from 'react';
import {
  COMPANY_DIVISIONS,
  type CompanyDivision,
} from '../data/lifelineData';
import {
  filterCompaniesByVertical,
  type VerticalFilter,
} from '../utils/portalLogic';

interface CompaniesSectionProps {
  onSelectDivision: (division: CompanyDivision) => void;
  onRequestQuote: (divisionLabel: string) => void;
}

const FILTER_OPTIONS: { id: VerticalFilter; label: string }[] = [
  { id: 'all', label: 'All Divisions' },
  { id: 'pharmaceutical-packaging', label: 'Pharma Packaging' },
  { id: 'animal-feed-supply', label: 'Animal Feed' },
  { id: 'healthcare', label: 'Healthcare' },
];

export function CompaniesSection({
  onSelectDivision,
  onRequestQuote,
}: CompaniesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<VerticalFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleCompanies = filterCompaniesByVertical(
    COMPANY_DIVISIONS,
    activeFilter
  );

  return (
    <section id="companies" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-lg">
            <div className="mb-3 flex items-center gap-3">
              <span
                className="inline-block h-[1.5px] w-6 bg-[#B68F40]"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#9C7830] uppercase">
                Our Operating Companies
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal leading-[1.15] text-[#0C1F3A] [text-wrap:balance]">
              Three specialist businesses under one quality standard
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter companies by industry vertical"
            className="flex max-w-full items-center gap-1 overflow-x-auto rounded-[2px] border border-slate-200 bg-[#FAF9F6] p-1 shrink-0"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(opt.id)}
                  className={`cursor-pointer rounded-[2px] px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#0C1F3A] text-white'
                      : 'text-slate-600 hover:text-[#0C1F3A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Division Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {visibleCompanies.map((company, index) => {
            const hasImageError = Boolean(failedImages[company.id]);
            return (
              <article
                key={company.id}
                className="flex flex-col justify-between border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300"
              >
                <div>
                  {/* Image Container with Fallback */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    {!hasImageError ? (
                      <img
                        src={company.image}
                        alt={company.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [company.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0C1F3A] to-[#132D52] p-6 text-center text-white">
                        <Building2
                          className="mb-3 h-8 w-8 text-[#CCA656]"
                          aria-hidden="true"
                        />
                        <span className="font-display text-lg">
                          {company.name}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    {/* Unboxed Clean Metadata */}
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono tabular-nums text-[#9C7830]">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{company.verticalLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        Est. {company.established}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-normal text-[#0C1F3A]">
                      {company.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {company.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                      {company.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="text-base font-semibold tabular-nums text-[#0C1F3A]">
                            {metric.value}
                          </div>
                          <div className="text-xs text-slate-500">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-[#FAF9F6] px-6 py-4">
                  <button
                    type="button"
                    onClick={() => onSelectDivision(company)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-[#0C1F3A] uppercase whitespace-nowrap shrink-0 hover:text-[#9C7830]"
                  >
                    <span>View Division Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestQuote(company.verticalLabel)}
                    className="cursor-pointer text-xs font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 whitespace-nowrap shrink-0 hover:text-[#0C1F3A]"
                  >
                    Inquire
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
