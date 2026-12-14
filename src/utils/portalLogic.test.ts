import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAREER_ROLES,
  COMPANY_DIVISIONS,
  INITIAL_DISPATCH_BATCHES,
  INITIAL_INQUIRIES,
} from '../data/lifelineData';
import {
  advanceInquiryStatus,
  authenticateStaffMember,
  createInquiryRecord,
  cycleDispatchStatus,
  filterCareerRoles,
  filterCompaniesByVertical,
  validateCareerApplicationForm,
  validateInquiryForm,
} from './portalLogic';

test('filterCompaniesByVertical returns all or specific vertical', () => {
  assert.equal(filterCompaniesByVertical(COMPANY_DIVISIONS, 'all').length, 5);
  const feedOnly = filterCompaniesByVertical(COMPANY_DIVISIONS, 'animal-feed-supply');
  assert.equal(feedOnly.length, 1);
  assert.equal(feedOnly[0].id, 'nutrihealth');
  assert.equal(filterCompaniesByVertical(COMPANY_DIVISIONS, 'healthcare').length, 2);
});

test('filterCareerRoles filters by vertical and search query', () => {
  assert.equal(filterCareerRoles(CAREER_ROLES, 'all', '').length, 4);
  assert.equal(filterCareerRoles(CAREER_ROLES, 'healthcare', '').length, 1);
  assert.equal(filterCareerRoles(CAREER_ROLES, 'all', 'bogura').length, 1);
  assert.equal(filterCareerRoles(CAREER_ROLES, 'all', 'nonexistent').length, 0);
});

test('validateInquiryForm rejects invalid inputs and accepts valid submissions', () => {
  const invalid = validateInquiryForm({
    name: '',
    organization: '',
    email: 'not-an-email',
    division: '',
    message: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateInquiryForm({
    name: 'Arif Chowdhury',
    organization: 'Dhaka Pharma Ltd.',
    email: 'arif@dhakapharma.example',
    division: 'Pharmaceutical Packaging',
    message: 'Requesting pricing and CoA details for 10ml amber vials.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateCareerApplicationForm enforces required candidate fields', () => {
  const invalid = validateCareerApplicationForm({
    applicantName: 'A',
    email: 'bad',
    phone: '123',
    note: 'hi',
  });
  assert.equal(invalid.valid, false);

  const valid = validateCareerApplicationForm({
    applicantName: 'Sadia Afrin',
    email: 'sadia@example.com',
    phone: '+8801711002233',
    note: 'Four years managing sterile primary packaging QA in Gazipur.',
  });
  assert.equal(valid.valid, true);
});

test('authenticateStaffMember validates credentials accurately', () => {
  const bad = authenticateStaffMember('LLG-1042', 'wrong');
  assert.equal(bad.authenticated, false);

  const good = authenticateStaffMember('llg-1042', 'lifeline2001');
  assert.equal(good.authenticated, true);
  assert.equal(good.staffName, 'Nusrat Jahan');
});

test('createInquiryRecord and status transitions update immutably', () => {
  const created = createInquiryRecord(
    {
      name: 'Kamrul Hasan',
      organization: 'Delta Diagnostics',
      email: 'kamrul@delta.example',
      division: 'Healthcare & Diagnostics',
      message: 'Need cold-chain reagent replenishment schedule for Sylhet.',
    },
    2,
    '2026-12-13 10:15'
  );
  assert.equal(created.status, 'New');

  const updated = advanceInquiryStatus([created, ...INITIAL_INQUIRIES], created.id);
  assert.equal(updated[0].status, 'In Review');

  const cycled = cycleDispatchStatus(INITIAL_DISPATCH_BATCHES, 'SMP-8849-B');
  const updatedBatch = cycled.find((b) => b.batchCode === 'SMP-8849-B');
  assert.equal(updatedBatch?.status, 'Cleared');
});
