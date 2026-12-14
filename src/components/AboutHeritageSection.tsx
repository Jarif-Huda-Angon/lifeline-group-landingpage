import { HERITAGE_METRICS, HERITAGE_MILESTONES } from '../data/lifelineData';

export function AboutHeritageSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-200 bg-[#FAF9F6] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Story */}
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-3">
              <span
                className="inline-block h-[1.5px] w-6 bg-[#B68F40]"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#9C7830] uppercase">
                Our Story &amp; Stewardship
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-normal leading-[1.15] text-[#0C1F3A] [text-wrap:balance]">
              Built on continuity, regulatory discipline, and local trust
            </h2>

            <p className="mt-6 text-[16px] leading-[1.7] text-slate-600">
              When Lifeline Group began operating in Dhaka in 2001, Bangladesh&apos;s
              domestic pharmaceutical sector was transitioning toward sterile
              exports and stricter quality standards. Rather than diversifying
              opportunistically, we built focused technical teams around three
              interconnected pillars of national health: sterile primary
              packaging, safe animal nutrition, and temperature-controlled
              clinical supply.
            </p>

            <p className="mt-4 text-[16px] leading-[1.7] text-slate-600">
              Every division operates with dedicated quality assurance
              engineers, vetted European and Asian manufacturing principals, and
              bonded warehousing across Gazipur, Savar, and Tejgaon.
            </p>
          </div>

          {/* Clean Hairline Chronology */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {HERITAGE_MILESTONES.map((milestone) => (
                <div
                  key={milestone.year}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-3">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#9C7830]">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="text-base font-semibold text-[#0C1F3A]">
                      {milestone.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {milestone.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Bar */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-slate-200 pt-10 lg:grid-cols-4 lg:gap-8">
          {HERITAGE_METRICS.map((item) => (
            <div key={item.label}>
              <div className="font-display text-3xl sm:text-4xl font-normal tabular-nums text-[#0C1F3A]">
                {item.value}
              </div>
              <div className="mt-1.5 text-sm text-slate-600">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
