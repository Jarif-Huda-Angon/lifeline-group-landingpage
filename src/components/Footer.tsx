import { BrandCrest } from './Navbar';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenPortal: () => void;
}

export function Footer({ onNavigateSection, onOpenPortal }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-[#081529] py-12 text-slate-300">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <BrandCrest className="h-7 w-6 shrink-0" />
          <div>
            <div className="font-display text-lg text-white">
              Lifeline Group
            </div>
            <div className="text-xs text-slate-400">
              Dhaka, Bangladesh · Established 2001
            </div>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs text-slate-300"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('about');
            }}
            className="hover:text-white"
          >
            About
          </a>
          <a
            href="#companies"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('companies');
            }}
            className="hover:text-white"
          >
            Our companies
          </a>
          <a
            href="#partners"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('partners');
            }}
            className="hover:text-white"
          >
            Partners
          </a>
          <a
            href="#careers"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('careers');
            }}
            className="hover:text-white"
          >
            Careers
          </a>
          <button
            type="button"
            onClick={onOpenPortal}
            className="cursor-pointer hover:text-white"
          >
            Staff Portal
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('contact');
            }}
            className="hover:text-white"
          >
            Contact
          </a>
        </nav>

        <div className="text-xs text-slate-400">
          © 2001–2026 Lifeline Group. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
