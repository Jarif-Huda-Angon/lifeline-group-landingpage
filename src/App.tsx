/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutHeritageSection } from './components/AboutHeritageSection';
import { CareerApplyModal } from './components/CareerApplyModal';
import { CareersSection } from './components/CareersSection';
import { CompaniesSection } from './components/CompaniesSection';
import { ContactSection } from './components/ContactSection';
import { DivisionModal } from './components/DivisionModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar, type ActiveView } from './components/Navbar';
import { PartnersSection } from './components/PartnersSection';
import { StaffPortalView } from './components/StaffPortalView';
import {
  INITIAL_DISPATCH_BATCHES,
  INITIAL_INQUIRIES,
  type CareerApplicationRecord,
  type CareerRole,
  type CompanyDivision,
  type DispatchBatchRecord,
  type InquiryRecord,
} from './data/lifelineData';
import {
  advanceInquiryStatus,
  cycleDispatchStatus,
} from './utils/portalLogic';

const STORAGE_KEYS = {
  inquiries: 'lifeline_group_inquiries_v1',
  batches: 'lifeline_group_batches_v1',
  applications: 'lifeline_group_applications_v1',
  staffSession: 'lifeline_group_staff_session_v1',
};

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('public');
  const [selectedDivision, setSelectedDivision] =
    useState<CompanyDivision | null>(null);
  const [applyingRole, setApplyingRole] = useState<CareerRole | null>(null);
  const [preselectedInquiryDivision, setPreselectedInquiryDivision] = useState(
    'Pharmaceutical Packaging'
  );

  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() =>
    readStored(STORAGE_KEYS.inquiries, INITIAL_INQUIRIES)
  );
  const [batches, setBatches] = useState<DispatchBatchRecord[]>(() =>
    readStored(STORAGE_KEYS.batches, INITIAL_DISPATCH_BATCHES)
  );
  const [applications, setApplications] = useState<CareerApplicationRecord[]>(
    () => readStored(STORAGE_KEYS.applications, [])
  );
  const [staffSession, setStaffSession] = useState<{
    staffName: string;
    roleTitle: string;
  } | null>(() => readStored(STORAGE_KEYS.staffSession, null));

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.inquiries,
        JSON.stringify(inquiries)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.batches,
        JSON.stringify(batches)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [batches]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.applications,
        JSON.stringify(applications)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [applications]);

  useEffect(() => {
    try {
      if (staffSession) {
        window.localStorage.setItem(
          STORAGE_KEYS.staffSession,
          JSON.stringify(staffSession)
        );
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.staffSession);
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [staffSession]);

  const scrollToSection = (sectionId: string) => {
    const performScroll = () => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (activeView !== 'public') {
      setActiveView('public');
      window.setTimeout(performScroll, 60);
    } else {
      performScroll();
    }
  };

  const handleRequestQuote = (divisionLabel: string) => {
    setPreselectedInquiryDivision(divisionLabel);
    scrollToSection('contact');
  };

  const handleOpenPortal = () => {
    setActiveView('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#0C1F3A]">
      <Navbar
        activeView={activeView}
        onNavigateSection={scrollToSection}
        onOpenPortal={handleOpenPortal}
      />

      {activeView === 'portal' ? (
        <StaffPortalView
          session={staffSession}
          inquiries={inquiries}
          batches={batches}
          applications={applications}
          onSignIn={(session) => setStaffSession(session)}
          onSignOut={() => setStaffSession(null)}
          onAdvanceInquiryStatus={(id) =>
            setInquiries((prev) => advanceInquiryStatus(prev, id))
          }
          onCycleBatchStatus={(batchCode) =>
            setBatches((prev) => cycleDispatchStatus(prev, batchCode))
          }
          onReturnPublic={() => scrollToSection('top')}
        />
      ) : (
        <main>
          <HeroSection
            onExploreCompanies={() => scrollToSection('companies')}
            onExploreStory={() => scrollToSection('about')}
          />

          <AboutHeritageSection />

          <CompaniesSection
            onSelectDivision={(division) => setSelectedDivision(division)}
            onRequestQuote={handleRequestQuote}
          />

          <PartnersSection
            onPartnerInquiry={() =>
              handleRequestQuote('Global Partnership / Principal')
            }
          />

          <CareersSection onApplyRole={(role) => setApplyingRole(role)} />

          <ContactSection
            preselectedDivision={preselectedInquiryDivision}
            existingInquiryCount={inquiries.length}
            onInquirySubmitted={(record) =>
              setInquiries((prev) => [record, ...prev])
            }
          />
        </main>
      )}

      <Footer
        onNavigateSection={scrollToSection}
        onOpenPortal={handleOpenPortal}
      />

      <DivisionModal
        division={selectedDivision}
        onClose={() => setSelectedDivision(null)}
        onRequestQuote={handleRequestQuote}
      />

      <CareerApplyModal
        role={applyingRole}
        existingApplicationCount={applications.length}
        onClose={() => setApplyingRole(null)}
        onSubmitApplication={(record) =>
          setApplications((prev) => [record, ...prev])
        }
      />
    </div>
  );
}
