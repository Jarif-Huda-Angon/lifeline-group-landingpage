import { ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';
import { CAREER_ROLES, type CareerRole } from '../data/lifelineData';
import { filterCareerRoles, type CareerFilter } from '../utils/portalLogic';

interface CareersSectionProps {
  onApplyRole: (role: CareerRole) => void;
}

const CAREER_FILTERS: { id: CareerFilter; label: string }[] = [
  { id: 'all', label: 'All Roles' },
  { id: 'pharmaceutical-packaging', label: 'PharmaPack' },
  { id: 'animal-feed-supply', label: 'AgroVet' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'corporate', label: 'Dhaka HQ' },
];

export function CareersSection({ onApplyRole }: CareersSectionProps) {
  const [filter, setFilter] = useState<CareerFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRoles = filterCareerRoles(CAREER_ROLES, filter, searchQuery);

  return (
    <section
      id="careers"
      className="border-b border-slate-200 bg-[#FAF9F6] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="mb-3 flex items-center gap-3">
              <span
                className="inline-block h-[1.5px] w-6 bg-[#B68F40]"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#9C7830] uppercase">
                Careers at Lifeline Group
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal leading-[1.15] text-[#0C1F3A] [text-wrap:balance]">
              Join specialist teams across Dhaka, Gazipur, and regional hubs
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <label htmlFor="career-search" className="sr-only">
                Search open roles
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="career-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search role or location..."
                className="w-full rounded-[2px] border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none sm:w-56"
              />
            </div>

            <div
              role="group"
              aria-label="Filter roles by division"
              className="flex flex-wrap items-center gap-1 rounded-[2px] border border-slate-200 bg-white p-1"
            >
              {CAREER_FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`cursor-pointer rounded-[2px] px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    filter === item.id
                      ? 'bg-[#0C1F3A] text-white'
                      : 'text-slate-600 hover:text-[#0C1F3A]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Role List */}
        {filteredRoles.length === 0 ? (
          <div className="mt-10 border border-slate-200 bg-white p-10 text-center">
            <p className="text-base font-medium text-[#0C1F3A]">
              No open roles match your current filter.
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Reset your search or switch divisions to inspect all current
              openings.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-[2px] border border-slate-300 px-4 py-2 text-xs font-semibold text-[#0C1F3A] hover:bg-slate-50"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200 bg-white">
            {filteredRoles.map((role) => (
              <div
                key={role.id}
                className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-[#9C7830]">
                      {role.division}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{role.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.experience}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-normal text-[#0C1F3A]">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {role.summary}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => onApplyRole(role)}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[2px] border border-[#0C1F3A] bg-white px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#0C1F3A] uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#0C1F3A] hover:text-white"
                  >
                    <span>Apply for Role</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
