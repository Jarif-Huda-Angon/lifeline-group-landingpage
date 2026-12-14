import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export type ActiveView = 'public' | 'portal';

interface NavbarProps {
  activeView: ActiveView;
  onNavigateSection: (sectionId: string) => void;
  onOpenPortal: () => void;
}

export function BrandCrest({ className = 'h-8 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 2L33 7.5V20.5C33 30.2 26.5 37.6 18 40C9.5 37.6 3 30.2 3 20.5V7.5L18 2Z"
        fill="#0C1F3A"
        stroke="#B68F40"
        strokeWidth="1.75"
      />
      <text
        x="18"
        y="26.5"
        textAnchor="middle"
        fill="#CCA656"
        fontFamily="Playfair Display, Georgia, serif"
        fontSize="17"
        fontWeight="600"
      >
        L
      </text>
    </svg>
  );
}

export function Navbar({
  activeView,
  onNavigateSection,
  onOpenPortal,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  const handlePortalClick = () => {
    setMobileOpen(false);
    onOpenPortal();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:h-[72px] lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68F40]"
        >
          <BrandCrest className="h-8 w-7 shrink-0" />
          <span className="font-display text-[21px] font-normal tracking-tight text-[#0C1F3A]">
            Lifeline Group
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-slate-600"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0C1F3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68F40]"
          >
            About
          </a>
          <a
            href="#companies"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('companies');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0C1F3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68F40]"
          >
            Our companies
          </a>
          <a
            href="#partners"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('partners');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0C1F3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68F40]"
          >
            Partners
          </a>
          <a
            href="#careers"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('careers');
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0C1F3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68F40]"
          >
            Careers
          </a>
          <button
            type="button"
            onClick={handlePortalClick}
            aria-current={activeView === 'portal' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 cursor-pointer border-b-2 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68F40] ${
              activeView === 'portal'
                ? 'border-[#B68F40] font-semibold text-[#0C1F3A]'
                : 'border-transparent hover:text-[#0C1F3A]'
            }`}
          >
            Staff Portal
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-[2px] bg-[#0C1F3A] px-5 py-2.5 text-[12px] font-semibold tracking-[0.12em] text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#132D52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68F40]"
          >
            CONTACT US
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-slate-200 text-[#0C1F3A] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('about');
              }}
              className="py-2 text-sm font-medium text-slate-700 hover:text-[#0C1F3A]"
            >
              About
            </a>
            <a
              href="#companies"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('companies');
              }}
              className="py-2 text-sm font-medium text-slate-700 hover:text-[#0C1F3A]"
            >
              Our companies
            </a>
            <a
              href="#partners"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('partners');
              }}
              className="py-2 text-sm font-medium text-slate-700 hover:text-[#0C1F3A]"
            >
              Partners
            </a>
            <a
              href="#careers"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('careers');
              }}
              className="py-2 text-sm font-medium text-slate-700 hover:text-[#0C1F3A]"
            >
              Careers
            </a>
            <button
              type="button"
              onClick={handlePortalClick}
              className="py-2 text-left text-sm font-medium text-[#0C1F3A]"
            >
              Staff Portal
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-[2px] bg-[#0C1F3A] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase"
            >
              CONTACT US
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
