import type {
  CareerApplicationRecord,
  CareerRole,
  CompanyDivision,
  DispatchBatchRecord,
  DispatchStatus,
  DivisionVertical,
  InquiryRecord,
  InquiryStatus,
} from '../data/lifelineData';

export type VerticalFilter = 'all' | DivisionVertical;
export type CareerFilter = 'all' | DivisionVertical | 'corporate';

export interface InquiryFormInput {
  name: string;
  organization: string;
  email: string;
  division: string;
  message: string;
}

export interface CareerApplicationInput {
  applicantName: string;
  email: string;
  phone: string;
  note: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function filterCompaniesByVertical(
  companies: CompanyDivision[],
  filter: VerticalFilter
): CompanyDivision[] {
  if (filter === 'all') {
    return companies;
  }
  return companies.filter((company) => company.vertical === filter);
}

export function filterCareerRoles(
  roles: CareerRole[],
  filter: CareerFilter,
  query: string
): CareerRole[] {
  const normalizedQuery = query.trim().toLowerCase();
  return roles.filter((role) => {
    const matchesVertical = filter === 'all' || role.vertical === filter;
    if (!matchesVertical) return false;
    if (!normalizedQuery) return true;
    return (
      role.title.toLowerCase().includes(normalizedQuery) ||
      role.division.toLowerCase().includes(normalizedQuery) ||
      role.location.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function validateInquiryForm(input: InquiryFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!input.organization.trim()) {
    errors.organization = 'Please enter your company or institution name.';
  }
  if (!input.email.trim() || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid business email address.';
  }
  if (!input.division.trim()) {
    errors.division = 'Please select a division.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please include a short note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCareerApplicationForm(
  input: CareerApplicationInput
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.applicantName.trim() || input.applicantName.trim().length < 2) {
    errors.applicantName = 'Please enter your full name.';
  }
  if (!input.email.trim() || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!input.phone.trim() || input.phone.trim().replace(/\D/g, '').length < 8) {
    errors.phone = 'Please provide a valid phone number.';
  }
  if (!input.note.trim() || input.note.trim().length < 10) {
    errors.note = 'Please summarize your relevant background (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createInquiryRecord(
  input: InquiryFormInput,
  existingCount: number,
  timestamp: string
): InquiryRecord {
  const numberPart = 2605 + existingCount;
  return {
    id: `INQ-${numberPart}`,
    name: input.name.trim(),
    organization: input.organization.trim(),
    email: input.email.trim(),
    division: input.division.trim(),
    message: input.message.trim(),
    submittedAt: timestamp,
    status: 'New',
  };
}

export function createCareerApplicationRecord(
  role: CareerRole,
  input: CareerApplicationInput,
  existingCount: number,
  timestamp: string
): CareerApplicationRecord {
  return {
    id: `APP-${101 + existingCount}`,
    roleId: role.id,
    roleTitle: role.title,
    applicantName: input.applicantName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    note: input.note.trim(),
    submittedAt: timestamp,
  };
}

export interface StaffAuthResult {
  authenticated: boolean;
  staffName?: string;
  roleTitle?: string;
  error?: string;
}

export function authenticateStaffMember(
  employeeId: string,
  passcode: string
): StaffAuthResult {
  const cleanId = employeeId.trim().toUpperCase();
  const cleanPass = passcode.trim();

  if (!cleanId) {
    return { authenticated: false, error: 'Employee ID is required.' };
  }
  if (!cleanPass || cleanPass.length < 4) {
    return { authenticated: false, error: 'Passcode must be at least 4 characters.' };
  }

  const directory: Record<string, { name: string; role: string; passcode: string }> = {
    'LLG-1042': {
      name: 'Nusrat Jahan',
      role: 'Operations Coordinator · Dhaka HQ',
      passcode: 'lifeline2001',
    },
    'LLG-2088': {
      name: 'Mahmudul Hasan',
      role: 'Quality Lead · Tongi Facility',
      passcode: 'pharma2026',
    },
  };

  const match = directory[cleanId];
  if (!match || match.passcode !== cleanPass) {
    return {
      authenticated: false,
      error: 'Invalid Employee ID or passcode. Try Demo Access or LLG-1042 / lifeline2001.',
    };
  }

  return {
    authenticated: true,
    staffName: match.name,
    roleTitle: match.role,
  };
}

export function advanceInquiryStatus(
  inquiries: InquiryRecord[],
  inquiryId: string
): InquiryRecord[] {
  const nextMap: Record<InquiryStatus, InquiryStatus> = {
    New: 'In Review',
    'In Review': 'Assigned',
    Assigned: 'New',
  };
  return inquiries.map((item) =>
    item.id === inquiryId ? { ...item, status: nextMap[item.status] } : item
  );
}

export function cycleDispatchStatus(
  batches: DispatchBatchRecord[],
  batchCode: string
): DispatchBatchRecord[] {
  const nextMap: Record<DispatchStatus, DispatchStatus> = {
    'QA Hold': 'Cleared',
    Cleared: 'In Transit',
    'In Transit': 'QA Hold',
  };
  return batches.map((batch) =>
    batch.batchCode === batchCode
      ? { ...batch, status: nextMap[batch.status] }
      : batch
  );
}
