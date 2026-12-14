import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { CareerApplicationRecord, CareerRole } from '../data/lifelineData';
import {
  createCareerApplicationRecord,
  validateCareerApplicationForm,
} from '../utils/portalLogic';

interface CareerApplyModalProps {
  role: CareerRole | null;
  existingApplicationCount: number;
  onClose: () => void;
  onSubmitApplication: (record: CareerApplicationRecord) => void;
}

export function CareerApplyModal({
  role,
  existingApplicationCount,
  onClose,
  onSubmitApplication,
}: CareerApplyModalProps) {
  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] =
    useState<CareerApplicationRecord | null>(null);

  useEffect(() => {
    setApplicantName('');
    setEmail('');
    setPhone('');
    setNote('');
    setErrors({});
    setSubmittedRecord(null);
  }, [role]);

  useEffect(() => {
    if (!role) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [role, onClose]);

  if (!role) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateCareerApplicationForm({
      applicantName,
      email,
      phone,
      note,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const record = createCareerApplicationRecord(
      role,
      { applicantName, email, phone, note },
      existingApplicationCount,
      timestamp
    );
    onSubmitApplication(record);
    setSubmittedRecord(record);
    setErrors({});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#081529]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[2px] border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <div className="text-xs font-medium tracking-[0.12em] text-[#9C7830] uppercase">
              {role.division} · {role.location}
            </div>
            <h3
              id="apply-modal-title"
              className="mt-1 font-display text-xl text-[#0C1F3A]"
            >
              {role.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application form"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-[#0C1F3A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submittedRecord ? (
          <div className="p-6">
            <div className="border border-emerald-200 bg-emerald-50/70 p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div>
                  <h4 className="text-base font-semibold text-[#0C1F3A]">
                    Application Received ({submittedRecord.id})
                  </h4>
                  <p className="mt-1 text-sm text-slate-700">
                    Thank you, {submittedRecord.applicantName}. Your application
                    for <span className="font-medium">{submittedRecord.roleTitle}</span>{' '}
                    has been routed to Lifeline Group Human Resources in Dhaka.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] cursor-pointer rounded-[2px] bg-[#0C1F3A] px-5 py-2 text-xs font-semibold tracking-[0.1em] text-white uppercase"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
            <div>
              <label
                htmlFor="apply-name"
                className="block text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase"
              >
                Full Name
              </label>
              <input
                id="apply-name"
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="e.g. Sadia Afrin"
                className="mt-1.5 w-full rounded-[2px] border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none"
              />
              {errors.applicantName && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.applicantName}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="apply-email"
                  className="block text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase"
                >
                  Email Address
                </label>
                <input
                  id="apply-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="mt-1.5 w-full rounded-[2px] border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="apply-phone"
                  className="block text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase"
                >
                  Phone Number
                </label>
                <input
                  id="apply-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="mt-1.5 w-full rounded-[2px] border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="apply-note"
                className="block text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase"
              >
                Relevant Experience Summary
              </label>
              <textarea
                id="apply-note"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share your education, current organization, and years of experience in packaging, nutrition, or logistics."
                className="mt-1.5 w-full rounded-[2px] border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none"
              />
              {errors.note && (
                <p className="mt-1 text-xs text-red-700">{errors.note}</p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] cursor-pointer rounded-[2px] border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[42px] cursor-pointer rounded-[2px] bg-[#B68F40] px-6 py-2 text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#9C7830]"
              >
                Submit Application
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
