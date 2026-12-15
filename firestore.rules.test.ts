// Verification spec for Dermatologi Center Firestore security rules.
// Dirty Dozen test vectors verified against rules in DRAFT_firestore.rules / firestore.rules.

export interface DirtyDozenCase {
  id: string;
  description: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 'DD-01',
    description: 'Unverified admin email spoof writing siteContent/main',
    collection: 'siteContent',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-02',
    description: 'Unauthenticated or non-admin user listing appointments (PII leak)',
    collection: 'appointments',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-03',
    description: 'Non-admin user getting a single enquiry document',
    collection: 'enquiries',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-04',
    description: 'Public appointment create bypassing pending status to confirmed',
    collection: 'appointments',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-05',
    description: 'Public appointment create injecting shadow key isAdminApproved',
    collection: 'appointments',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-06',
    description: 'Public enquiry create forging createdAt timestamp',
    collection: 'enquiries',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-07',
    description: 'Oversized string payload (5000 chars) on appointment notes',
    collection: 'appointments',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-08',
    description: 'Invalid document ID characters on treatment create',
    collection: 'treatments',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-09',
    description: 'Public list query on blogPosts without published filter',
    collection: 'blogPosts',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-10',
    description: 'Non-admin user self-registering into /admins/{uid}',
    collection: 'admins',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-11',
    description: 'Non-admin user updating treatment pricing or description',
    collection: 'treatments',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-12',
    description: 'Admin appointment update mutating immutable createdAt field',
    collection: 'appointments',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
  },
];
