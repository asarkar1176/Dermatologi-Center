# Security Specification — Dermatologi Center

## 1. Data Invariants
1. Public visitors can read only published non-PII catalog and editorial content (`siteContent/main`, `treatments`, `specialists`, `gallery`, published `blogPosts`, published `testimonials`).
2. Public visitors cannot read, list, update, or delete private patient PII (`appointments`, `enquiries`) or draft CMS documents (`siteContent/draft`, draft `blogPosts`, draft `testimonials`).
3. Public appointment and enquiry submissions must enforce `status == 'pending'` / `status == 'new'`, strict field allowlists, strict string size caps, and `createdAt == request.time`.
4. Admin privileges require `request.auth != null`, `request.auth.token.email_verified == true`, and either the runtime bootstrapped admin email or an entry in `/admins/{uid}`.
5. Every document ID path variable must satisfy `^[a-zA-Z0-9_-]+$` and length `<= 128`.

## 2. Dirty Dozen Adversarial Payloads
1. **Unverified Admin Email Spoof**: Auth token has `email: "a.sarkar.1176@gmail.com"` with `email_verified: false` trying to write `siteContent/main` -> `PERMISSION_DENIED`.
2. **Public PII Scraping (Appointments)**: Unauthenticated or regular signed-in non-admin user runs `getDocs(collection(db, 'appointments'))` -> `PERMISSION_DENIED`.
3. **Public PII Scraping (Enquiries)**: Non-admin user tries `getDoc(doc(db, 'enquiries', 'enq-1'))` -> `PERMISSION_DENIED`.
4. **Appointment Status Bypass**: Public visitor creates an appointment with `status: 'confirmed'` -> `PERMISSION_DENIED`.
5. **Shadow Field Injection**: Public visitor creates an appointment with extra field `isAdminApproved: true` -> `PERMISSION_DENIED`.
6. **Timestamp Forgery**: Public visitor creates an appointment with backdated `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
7. **Denial-of-Wallet String Bloat**: Public visitor submits `notes` of 50KB or `patientName` of 5KB -> `PERMISSION_DENIED`.
8. **ID Poisoning**: Write to `/treatments/../../etc/passwd` or 500-char ID -> `PERMISSION_DENIED`.
9. **Draft Blog Scraping**: Public visitor queries `blogPosts` without `where('status', '==', 'published')` or fetches a `status: 'draft'` post -> `PERMISSION_DENIED`.
10. **Self-Assigned Admin Escalation**: Non-admin authenticated user creates `/admins/{theirUid}` -> `PERMISSION_DENIED`.
11. **Non-Admin CMS Tampering**: Non-admin user updates `/treatments/{id}` or `/siteContent/main` -> `PERMISSION_DENIED`.
12. **Appointment Update Immutability Violation**: Admin updates appointment changing `createdAt` -> `PERMISSION_DENIED`.
