# LawBridge feature and security review

Compared with the proposal sections 5, 6, 10 and 11 and pitch deck slides 4–6, 14–16 (PDF page numbers). This is a fictional-data pilot. Coverage describes local functionality. It does not certify security, accessibility or legal compliance.

| Requirement | Available locally | Outstanding |
|---|---|---|
| Public assistant | Bilingual follow-up matching, optional voice input and local model routing, meeting summaries | Free-form grounded answers, terminology explanations and evaluation |
| Legal hub and procedures | Nine preparation guides across seven categories, official links and checklists | Procedure-specific detail, Community Justice Centre guide, content review schedule and full interface translation |
| Directory | Search, practice, languages, location, meeting filters and pilot profiles | Independent current status verification and registry integration |
| Consultation | Request, schedule preference, conflict record, acceptance, messages, appointments | Full firm-wide conflict workflow and calendar integration |
| Templates | Editable and downloadable worksheets plus preparation lists | Lawyer-reviewed document library |
| Private case | Files, tasks, updates, activity indicators, in-app reminders | Push or email delivery, live syncing |
| Professional verification | Hosted professional MFA, pending applications, admin dashboard, suspension and operator review, separate credentials, role and firm checks | Managed identity, supporting-document verification, regular rechecks |
| Evidence | Folders, exact duplicates, excerpts, PDF/TXT page search, date patterns and source-linked timeline | OCR, near duplicates, reliable entity and missing-month detection, full indexing |
| Drafting | Editable outlines, line differences, checked events, lawyer release | Legal-quality evaluation, citation validation and version management |
| AI | Optional local professional inference connector with mocked tests | No model installed or evaluated. No automated legal research or autonomous advice |
| Research | External judgment and statute links, pasted text comparison | Licensed search corpus and verified cited answers |
| Case and client management | Role-specific dashboards, calendar, staff assignment, client history, internal notes, tasks, dates and closure | External calendar sync, account editing, client relationship management and exports |
| Commercial and infrastructure | Proposed firm pricing, admin trial register, aggregate counts, encrypted records, optional encrypted snapshot command | Payments, subscriptions, managed hosting, cloud storage and integrations |

## Verification

Additional checks cover multilingual guidance, downloads preparation, portal examples, hosted MFA, email code handling, password reset, operator enrolment and backup restoration. External SMTP, scanning and model connections require live configuration and independent validation.

Run runtime\python.exe preview.py and runtime\python.exe test_portals.py. Tests use isolated temporary databases. Edge layout checks cover widths 320, 375, 390, 768, 820, 1024 and 1360 CSS pixels. Browser flows exercise sign-in, draft release, enquiry creation and active case access. Physical devices, Safari, Firefox, assistive technology, sustained load and independent penetration testing remain unverified.

Server tests cover access to unrelated matters and files, pre-engagement uploads, private notes and records, staff removal, draft release, reference checks, closure, missing CSRF token, authenticator enrolment, logout, applicant privacy and firm separation. These are selected regression tests.

## Before real use

1. Keep fictional data only. Replace demo access and plaintext login handout. Require verified identity, MFA, recovery and per-account abuse prevention. Use HTTPS and Secure cookies on deployed hosts. The current server is HTTP on loopback only.
2. Separate keys from encrypted data. Add managed backups and restore tests, isolated upload inspection and scanning, audit retention, monitoring and breach procedures. Audit metadata is readable by local database operators.
3. Review purpose, consent, sharing, deletion and retention, provider terms, residency and model training restrictions with Singapore privacy and legal professionals. Obtain independent security review and retest before any live matters.
4. Validate translations, authorities, dates and approvals with lawyers. Direct lawyer messages and explicitly shared files bypass the draft review queue. The lawyer must review these before sending.

Reference checks included [OWASP file uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html), [OWASP sessions](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) and [Singapore PDPC obligations](https://www.pdpc.gov.sg/overview-of-pdpa/the-legislation/personal-data-protection-act/data-protection-obligations).
