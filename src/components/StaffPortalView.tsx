import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  FileText,
  Lock,
  LogOut,
  PackageCheck,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  STAFF_SOP_NOTICES,
  type CareerApplicationRecord,
  type DispatchBatchRecord,
  type InquiryRecord,
} from '../data/lifelineData';
import { authenticateStaffMember } from '../utils/portalLogic';

interface StaffSession {
  staffName: string;
  roleTitle: string;
}

interface StaffPortalViewProps {
  session: StaffSession | null;
  inquiries: InquiryRecord[];
  batches: DispatchBatchRecord[];
  applications: CareerApplicationRecord[];
  onSignIn: (session: StaffSession) => void;
  onSignOut: () => void;
  onAdvanceInquiryStatus: (id: string) => void;
  onCycleBatchStatus: (batchCode: string) => void;
  onReturnPublic: () => void;
}

type PortalTab = 'inquiries' | 'dispatch' | 'sop';

export function StaffPortalView({
  session,
  inquiries,
  batches,
  applications,
  onSignIn,
  onSignOut,
  onAdvanceInquiryStatus,
  onCycleBatchStatus,
  onReturnPublic,
}: StaffPortalViewProps) {
  const [employeeId, setEmployeeId] = useState('');
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<PortalTab>('inquiries');

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = authenticateStaffMember(employeeId, passcode);
    if (!res.authenticated || !res.staffName || !res.roleTitle) {
      setAuthError(res.error || 'Unable to sign in.');
      return;
    }
    setAuthError('');
    onSignIn({ staffName: res.staffName, roleTitle: res.roleTitle });
  };

  const handleDemoSignIn = () => {
    setAuthError('');
    onSignIn({
      staffName: 'Nusrat Jahan',
      roleTitle: 'Operations Coordinator · Dhaka HQ',
    });
  };

  if (!session) {
    return (
      <main className="min-h-[calc(100vh-140px)] bg-[#FAF9F6] py-16">
        <div className="mx-auto max-w-md px-6">
          <button
            type="button"
            onClick={onReturnPublic}
            className="mb-8 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.1em] text-slate-600 uppercase hover:text-[#0C1F3A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Public Site</span>
          </button>

          <div className="border border-slate-200 bg-white p-8">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#9C7830] uppercase">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Internal Operations Access</span>
            </div>

            <h1 className="mt-2 font-display text-3xl font-normal text-[#0C1F3A]">
              Lifeline Staff Portal
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Review incoming division inquiries, cold-chain batch clearance
              statuses, and Dhaka quality SOP updates.
            </p>

            <form
              onSubmit={handleLoginSubmit}
              noValidate
              className="mt-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="staff-id"
                  className="block text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase"
                >
                  Employee ID
                </label>
                <input
                  id="staff-id"
                  type="text"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="LLG-1042"
                  className="mt-1.5 w-full rounded-[2px] border border-slate-300 px-3.5 py-2.5 font-mono text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="staff-passcode"
                  className="block text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase"
                >
                  Passcode
                </label>
                <input
                  id="staff-passcode"
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-[2px] border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none"
                />
              </div>

              {authError && (
                <p
                  role="alert"
                  className="border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800"
                >
                  {authError}
                </p>
              )}

              <button
                type="submit"
                className="min-h-[44px] w-full cursor-pointer rounded-[2px] bg-[#0C1F3A] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#132D52]"
              >
                Sign In to Portal
              </button>
            </form>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <div className="text-xs text-slate-500">
                Previewing the MVP? Enter immediately with the Dhaka HQ demo
                session:
              </div>
              <button
                type="button"
                onClick={handleDemoSignIn}
                className="mt-3 min-h-[42px] w-full cursor-pointer rounded-[2px] border border-[#B68F40] bg-[#FAF9F6] px-4 py-2 text-xs font-semibold tracking-[0.1em] text-[#0C1F3A] uppercase transition-colors hover:bg-[#B68F40] hover:text-white"
              >
                Sign in with Demo Staff Account
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-140px)] bg-[#FAF9F6] py-12">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Portal Header Bar */}
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <button
              type="button"
              onClick={onReturnPublic}
              className="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-slate-600 uppercase hover:text-[#0C1F3A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Public Site</span>
            </button>
            <h1 className="font-display text-3xl font-normal text-[#0C1F3A]">
              Staff Operations Portal
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Signed in as{' '}
              <span className="font-semibold text-[#0C1F3A]">
                {session.staffName}
              </span>{' '}
              · {session.roleTitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 self-start rounded-[2px] border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:self-center"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Summary KPIs */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="border border-slate-200 bg-white p-5">
            <div className="text-xs font-medium tracking-[0.08em] text-slate-500 uppercase">
              Active Partner Inquiries
            </div>
            <div className="mt-2 font-display text-3xl tabular-nums text-[#0C1F3A]">
              {inquiries.length}
            </div>
          </div>

          <div className="border border-slate-200 bg-white p-5">
            <div className="text-xs font-medium tracking-[0.08em] text-slate-500 uppercase">
              Tracked Consignments
            </div>
            <div className="mt-2 font-display text-3xl tabular-nums text-[#0C1F3A]">
              {batches.length}
            </div>
          </div>

          <div className="border border-slate-200 bg-white p-5">
            <div className="text-xs font-medium tracking-[0.08em] text-slate-500 uppercase">
              Candidate Applications
            </div>
            <div className="mt-2 font-display text-3xl tabular-nums text-[#0C1F3A]">
              {applications.length}
            </div>
          </div>
        </div>

        {/* Workspace Tabs */}
        <div
          role="tablist"
          aria-label="Staff portal sections"
          className="mt-8 flex flex-wrap gap-2 border-b border-slate-200"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'inquiries'}
            onClick={() => setActiveTab('inquiries')}
            className={`inline-flex cursor-pointer items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === 'inquiries'
                ? 'border-[#B68F40] text-[#0C1F3A]'
                : 'border-transparent text-slate-600 hover:text-[#0C1F3A]'
            }`}
          >
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
            <span>Partner Inquiries ({inquiries.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'dispatch'}
            onClick={() => setActiveTab('dispatch')}
            className={`inline-flex cursor-pointer items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === 'dispatch'
                ? 'border-[#B68F40] text-[#0C1F3A]'
                : 'border-transparent text-slate-600 hover:text-[#0C1F3A]'
            }`}
          >
            <PackageCheck className="h-4 w-4" aria-hidden="true" />
            <span>Batch &amp; Cold-Chain Dispatch</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'sop'}
            onClick={() => setActiveTab('sop')}
            className={`inline-flex cursor-pointer items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium whitespace-nowrap ${
              activeTab === 'sop'
                ? 'border-[#B68F40] text-[#0C1F3A]'
                : 'border-transparent text-slate-600 hover:text-[#0C1F3A]'
            }`}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>SOPs &amp; Candidate Queue</span>
          </button>
        </div>

        {/* Tab 1: Inquiries */}
        {activeTab === 'inquiries' && (
          <div className="mt-6 divide-y divide-slate-200 border border-slate-200 bg-white">
            {inquiries.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium text-[#0C1F3A]">
                      {item.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.division}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {item.submittedAt}
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-base font-semibold text-[#0C1F3A]">
                    {item.organization} — {item.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{item.message}</p>
                  <div className="mt-1.5 text-xs text-slate-500">
                    Contact: {item.email}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-semibold text-slate-700">
                    Status: {item.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAdvanceInquiryStatus(item.id)}
                    className="min-h-[38px] cursor-pointer rounded-[2px] border border-[#0C1F3A] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0C1F3A] whitespace-nowrap transition-colors hover:bg-[#0C1F3A] hover:text-white"
                  >
                    Advance Status
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Batch Dispatch */}
        {activeTab === 'dispatch' && (
          <div className="mt-6 overflow-x-auto border border-slate-200 bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#FAF9F6] text-xs font-semibold tracking-[0.06em] text-slate-600 uppercase">
                  <th className="px-5 py-3.5">Batch Code</th>
                  <th className="px-5 py-3.5">Division</th>
                  <th className="px-5 py-3.5">Consignment</th>
                  <th className="px-5 py-3.5">Destination</th>
                  <th className="px-5 py-3.5">Thermal Band</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {batches.map((batch) => (
                  <tr key={batch.batchCode} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-mono text-xs font-medium text-[#0C1F3A]">
                      {batch.batchCode}
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {batch.division}
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {batch.consignment}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {batch.destination}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-600">
                      {batch.temperatureBand}
                    </td>
                    <td className="px-5 py-4 font-medium text-[#0C1F3A]">
                      {batch.status}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => onCycleBatchStatus(batch.batchCode)}
                        className="cursor-pointer rounded-[2px] border border-slate-300 px-3 py-1.5 text-xs font-medium text-[#0C1F3A] whitespace-nowrap hover:border-[#0C1F3A]"
                      >
                        Update Stage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: SOPs & Candidate Queue */}
        {activeTab === 'sop' && (
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div className="border border-slate-200 bg-white">
              <div className="border-b border-slate-200 bg-[#FAF9F6] px-6 py-4">
                <h2 className="text-sm font-semibold text-[#0C1F3A]">
                  Active Quality &amp; Commercial SOP Notices
                </h2>
              </div>
              <div className="divide-y divide-slate-200">
                {STAFF_SOP_NOTICES.map((sop) => (
                  <div key={sop.id} className="p-6">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono text-[#9C7830]">
                        {sop.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{sop.department}</span>
                      <span aria-hidden="true">·</span>
                      <span>{sop.updated}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-[#0C1F3A]">
                      {sop.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{sop.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-slate-200 bg-white">
              <div className="border-b border-slate-200 bg-[#FAF9F6] px-6 py-4">
                <h2 className="text-sm font-semibold text-[#0C1F3A]">
                  Submitted Career Applications ({applications.length})
                </h2>
              </div>
              {applications.length === 0 ? (
                <div className="p-6 text-sm text-slate-600">
                  No new applications submitted during this session yet.
                  Applications submitted from the public Careers section appear
                  here automatically.
                </div>
              ) : (
                <div className="divide-y divide-slate-200">
                  {applications.map((app) => (
                    <div key={app.id} className="p-6">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-mono text-[#9C7830]">
                          {app.id}
                        </span>
                        <span className="font-mono tabular-nums">
                          {app.submittedAt}
                        </span>
                      </div>
                      <h3 className="mt-1.5 flex items-center gap-2 text-base font-semibold text-[#0C1F3A]">
                        <CheckCircle2
                          className="h-4 w-4 text-[#B68F40]"
                          aria-hidden="true"
                        />
                        <span>{app.applicantName}</span>
                      </h3>
                      <div className="mt-0.5 text-xs font-medium text-slate-700">
                        Role: {app.roleTitle}
                      </div>
                      <p className="mt-2 text-sm text-slate-600">{app.note}</p>
                      <div className="mt-2 text-xs text-slate-500">
                        {app.email} · {app.phone}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
