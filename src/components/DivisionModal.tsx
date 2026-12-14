import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { useEffect } from 'react';
import type { CompanyDivision } from '../data/lifelineData';

interface DivisionModalProps {
  division: CompanyDivision | null;
  onClose: () => void;
  onRequestQuote: (divisionLabel: string) => void;
}

export function DivisionModal({
  division,
  onClose,
  onRequestQuote,
}: DivisionModalProps) {
  useEffect(() => {
    if (!division) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [division, onClose]);

  if (!division) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#081529]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="division-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2px] border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex h-14 w-28 shrink-0 items-center justify-center border border-slate-200 bg-white p-2">
              <img
                src={division.logo}
                alt={division.logoAlt}
                referrerPolicy="no-referrer"
                className="max-h-10 w-auto max-w-full object-contain"
              />
            </div>
            <div>
              <div className="text-xs font-medium tracking-[0.12em] text-[#9C7830] uppercase">
                Sister Concern · {division.verticalLabel} · Est. {division.established}
              </div>
              <h3
                id="division-modal-title"
                className="mt-1 font-display text-2xl text-[#0C1F3A]"
              >
                {division.name}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${division.name} profile`}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0C1F3A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[2px] bg-slate-100">
            <img
              src={division.image}
              alt={division.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-[15px] leading-relaxed text-slate-700">
            {division.narrative}
          </p>

          <div className="grid grid-cols-2 gap-4 border-y border-slate-200 py-4">
            {division.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="font-display text-2xl tabular-nums text-[#0C1F3A]">
                  {metric.value}
                </div>
                <div className="text-xs text-slate-600">{metric.label}</div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-[0.12em] text-slate-500 uppercase">
              Core Product &amp; Service Scope
            </h4>
            <ul className="mt-3 space-y-2.5">
              {division.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B68F40]"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <div className="text-xs text-slate-500">
              Operations Hub: <span className="font-medium text-slate-800">{division.headquarters}</span>
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Compliance:{' '}
              <span className="font-medium text-slate-800">
                {division.complianceStandards.join(' · ')}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#FAF9F6] px-6 py-4">
          <span className="text-xs text-slate-600">
            Direct desk: {division.leadContact}
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote(division.name);
            }}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[2px] bg-[#0C1F3A] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#132D52]"
          >
            <span>Request Company Inquiry</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
