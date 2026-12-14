import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { InquiryRecord } from '../data/lifelineData';
import {
  createInquiryRecord,
  validateInquiryForm,
} from '../utils/portalLogic';

interface ContactSectionProps {
  preselectedDivision: string;
  existingInquiryCount: number;
  onInquirySubmitted: (record: InquiryRecord) => void;
}

const DIVISION_OPTIONS = [
  'Necon Impex Limited',
  'Symport',
  'Nutrihealth Ltd.',
  'Lifeline Diagnostic',
  'Meena IVF',
  'Global Partnership / Principal',
  'Corporate & General Inquiries',
];

export function ContactSection({
  preselectedDivision,
  existingInquiryCount,
  onInquirySubmitted,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [division, setDivision] = useState(
    preselectedDivision || 'Pharmaceutical Packaging'
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] =
    useState<InquiryRecord | null>(null);

  useEffect(() => {
    if (preselectedDivision) {
      setDivision(preselectedDivision);
    }
  }, [preselectedDivision]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateInquiryForm({
      name,
      organization,
      email,
      division,
      message,
    });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const record = createInquiryRecord(
      { name, organization, email, division, message },
      existingInquiryCount,
      timestamp
    );

    onInquirySubmitted(record);
    setSubmittedRecord(record);
    setName('');
    setOrganization('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Corporate Office Details */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span
                className="inline-block h-[1.5px] w-6 bg-[#B68F40]"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold tracking-[0.16em] text-[#9C7830] uppercase">
                Contact &amp; Inquiries
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-normal leading-[1.15] text-[#0C1F3A] [text-wrap:balance]">
              Speak directly with our Dhaka commercial &amp; quality desks
            </h2>

            <p className="mt-5 text-[15px] leading-[1.7] text-slate-600">
              Whether requesting primary packaging specifications, scheduling a
              feed-mill nutrition consultation, or opening a diagnostic supply
              account, inquiries are routed directly to the relevant division
              team.
            </p>

            <dl className="mt-8 space-y-5 border-t border-slate-200 pt-7 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B68F40]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-semibold text-[#0C1F3A]">
                    Dhaka Corporate Office
                  </dt>
                  <dd className="mt-0.5 text-slate-600">
                    Level 8, Gulshan Center Point, Gulshan Avenue, Dhaka 1212,
                    Bangladesh
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B68F40]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-semibold text-[#0C1F3A]">
                    Commercial Switchboard
                  </dt>
                  <dd className="mt-0.5 font-mono text-slate-600">
                    +880 2-5881-4209 · Sun–Thu, 09:00–18:00 BST
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B68F40]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-semibold text-[#0C1F3A]">
                    General Desk
                  </dt>
                  <dd className="mt-0.5 text-slate-600">
                    info@lifelinegroup-bd.com
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-slate-200 bg-[#FAF9F6] p-6 sm:p-8">
              {submittedRecord ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3 border border-emerald-200 bg-white p-5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-semibold text-[#0C1F3A]">
                        Inquiry Logged — Reference {submittedRecord.id}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        Your message for{' '}
                        <span className="font-medium text-[#0C1F3A]">
                          {submittedRecord.division}
                        </span>{' '}
                        has been received and recorded in our Dhaka operations
                        queue. A specialist will respond within one business
                        day.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="min-h-[42px] cursor-pointer rounded-[2px] border border-[#0C1F3A] bg-white px-5 py-2 text-xs font-semibold tracking-[0.1em] text-[#0C1F3A] uppercase hover:bg-[#0C1F3A] hover:text-white"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Tariqul Islam"
                        className="mt-1.5 w-full rounded-[2px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase"
                      >
                        Organization
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Company or Hospital Name"
                        className="mt-1.5 w-full rounded-[2px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none"
                      />
                      {errors.organization && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.organization}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase"
                      >
                        Business Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-[2px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-division"
                        className="block text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase"
                      >
                        Division of Interest
                      </label>
                      <select
                        id="contact-division"
                        value={division}
                        onChange={(e) => setDivision(e.target.value)}
                        className="mt-1.5 w-full rounded-[2px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none"
                      >
                        {DIVISION_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.division && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.division}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-[0.06em] text-slate-700 uppercase"
                    >
                      Inquiry Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify packaging specifications, feed additive volumes, diagnostic equipment lines, or partnership scope."
                      className="mt-1.5 w-full rounded-[2px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C1F3A] focus:border-[#0C1F3A] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-slate-500">
                      Submissions appear immediately in the Dhaka Staff Portal
                      queue.
                    </span>
                    <button
                      type="submit"
                      className="min-h-[46px] cursor-pointer rounded-[2px] bg-[#0C1F3A] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#132D52]"
                    >
                      SEND INQUIRY
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
