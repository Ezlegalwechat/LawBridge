# LawBridge Singapore

The original Windows workspace includes a portable Python runtime. Double-click **Start LawBridge.cmd** to use it. The repository excludes the runtime, generated accounts, encryption keys and local data.

For a fresh clone on Windows, install Python 3.12 and run these commands in PowerShell from the project folder.

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```

Open http://127.0.0.1:8077. Press Ctrl+C to stop the server. For the checks below, substitute `.venv\Scripts\python.exe` for `runtime\python.exe` on a fresh clone. Never serve this directory with a generic file server.

## Try both sides

Use fictional material only. The first launch generates private/pilot-logins.txt. Keep it private. Use separate browser profiles or a private window for simultaneous sessions. A new sign-in replaces the previous session for that account.

1. Sign in as client4@example.test and choose My cases. Open the seeded salary enquiry, read the bilingual message and upload a fictional payslip. Alternatively, find Clara Tan and send a new enquiry.
2. Use For professionals and lawyer1@example.test. Open the existing matter or review the new enquiry. For a new matter, record an independent conflict check and offer terms. Switch back to the client and accept. Reload to see new activity across sessions.
3. Assign staff3@example.test under Matter access. Staff can work on this matter but cannot release drafts. The unrelated lawyer2@example.test should see neither matter.
4. Create a timeline event with a message or file page. Leave uncertain dates unresolved. Verify supported events, build a draft outline and review before releasing. Direct lawyer messages, shared files and tasks are published immediately. Internal entries remain private. Delivery, reminders and notifications are in-app on refresh.
5. Select the account name to enrol an authenticator. Keep the authenticator available. No account recovery service is configured.

## Operator notes

Run runtime\python.exe app.py review locally to process pending applications. This is a trusted operator command. Independently check identity, employer, credentials, professional category and current authority before assigning permissions. Only authorised practising lawyers should receive the lawyer role. The first profile segment before • identifies the firm and must exactly match for staff assignments. No live credential registry or email verification is connected.

The bilingual question tool matches keywords to preparation guides. It does not interpret rights or answer arbitrary legal questions. Some account and workspace controls are English-only. Guides, worksheets and fictional listings need editorial review. External resources include [MOM](https://www.mom.gov.sg/employment-practices/salary), [Singapore Courts](https://www.judiciary.gov.sg/civil/small-claims), [SPF](https://www.police.gov.sg/e-Services) and the [Legal Aid Bureau](https://lab.mlaw.gov.sg/). Nothing is filed with these services.

The offline workspace uses filename and content rules, SHA-256 exact duplicate checks, date patterns, page snippets, literal search, line comparisons and editable outlines. It does not OCR images. Text is truncated at 60,000 characters for TXT and 6,000 characters per page for the first 30 PDF pages. Research links open external sources. There is no licensed case-law index.

Optional local AI requires a separately installed local-only Ollama-compatible service on 127.0.0.1 port 11434. Set LB_MODEL to the installed model name before starting app.py. This enables manual requests on active matters only. Review service logging, cloud fallback, retention and training settings before enabling. Partial record text (up to 18,000 characters) and the operator's prompt are sent to that service. Outputs may be wrong and require source checks. No AI output automatically reaches a client. The integration was tested with a mocked generator only.

## Validation

Run runtime\python.exe test_portals.py for isolated server tests. The optional runtime\python.exe preview.py browser check needs Playwright and installed Edge and writes preview.png. Both use temporary data.

## Boundaries before deployment

Keep the service on loopback. It uses HTTP with HTTP-only SameSite cookies, a 30-minute session lifetime, CSRF checks, a shared login attempt limit, Argon2 password hashes and optional TOTP. Application records and file blobs use Fernet encryption. The key, database and fictional login file are together in private/. Anyone who can read that folder can recover the data. Audit metadata is plain SQLite and lacks tamper protection. Protect the entire folder and exclude it from distribution. LB_DATA can point to a separate protected directory. Removing or losing the key breaks access to existing records.

This single-machine pilot has no production security or compliance certification. Before any live use, remove demo data and access, separate keys from storage, configure managed identity and required MFA, HTTPS and secure cookies, tenant identifiers, granular throttling, monitored immutable logs, malware scanning and isolated document parsing, backups, retention and deletion procedures, and independent security, professional and Singapore privacy reviews. Only open trusted fictional files. Test access rules against the [OWASP authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).

No live payments, subscriptions, government filing, external notifications, cloud storage or integrations with firm systems are enabled.
