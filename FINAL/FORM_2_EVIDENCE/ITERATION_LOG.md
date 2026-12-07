# Iteration log

Hivelet: A Web-Based Apartment Management System for Fe Galang Da Silva Boarding House.
Up to date on 1 December 2026.

This is the record of the Agile development, iteration by iteration: what each iteration set out to do,
what was built or changed in each module, how it was tested and evaluated, and what it handed to the
next. It is not the revision log. The revision log (Form 2, item 7) lists each round of testing or
review and what was changed because of it; this log follows the iterations themselves.

It matches the paper: Chapter 3, Section 3.2, the schedule in Appendix C, and Appendix M, Table M-19.
The commit counts come from the project's git history, which holds every change with its date and
reason. Nothing here is new.

## Summary

| | First build | Iteration 1 | Iteration 2 |
| :--- | :--- | :--- | :--- |
| Dates (2026) | 24 July to 28 August | 12 September to 31 October | 1 November onward |
| Goal | A first working version from the landlady's paper and spreadsheet workflow | Verify the system and its documents against each other and correct the errors, then put the system in the hands of the landlady and her tenants and refine it from their feedback, the testing and the first round of evaluation | Redesign the screens, adding no module, and have a second round of users and technical evaluators try and rate the redesigned system |
| Commits | 95 | 1,732 | 323 to 30 November |
| Code changes shown in Chapter 3 | Appendix I, the first design | Figures 3-13 to 3-18, one for each core module | Figures 3-19 to 3-24, one for each core module |
| Testing | None recorded | Seven automated check suites, growing to 21; the screen-versus-database audit; the testing day (30 September); the technical evaluators' review (3 October); a security review | The 114 test cases of Appendix L run again (4 to 13 November): 99 passed, 10 timings taken, 5 could not be run, none failed; a click-by-click audit of every screen (6 November) |
| Evaluation (ISO/IEC 25010) | None | First round: users 4.75, five technical evaluators 4.34 (Table M-29) | Second round: users 4.84 (n = 14), three technical evaluators 4.90, both Very High Quality (Table 4-17) |
| Ended with | 937 income rows and 1,327 expense allocations transferred from the landlady's workbook | The system hosted and in use beside the landlady's own records | The redesigned system in use, rated Very High Quality |

## First build (24 July to 28 August 2026), before the iterations

The first build is not an iteration. It produced the first working version from which the two
iterations started, shown in Appendix I. It built the public site, the tenant and landlady portals, the
income and expense ledgers, repairs, inquiries, notifications, the audit trail and the installable web
application, and transferred the landlady's records from her workbook.

From 29 August to 11 September there were no commits. These two weeks were spent preparing and
submitting the system design documents the course required (IT 124 Learning Module 01, System
Design Refinement).

## Iteration 1 (12 September to 31 October 2026)

**Goal.** Verify the system and its documents against each other and correct the errors found, then put
the system in the hands of the landlady and her tenants and refine it from their feedback, the testing
and the first round of evaluation (Chapter 3, Section 3.2). The full record of each phase is
Appendix M, Table M-19.

### Work by phase

| Phase | What was done |
| :--- | :--- |
| Requirements | The landlady settled four questions on 13 September: 33 units, no grace period, no automatic rent increase, and tenants recorded without an email address. Her answers of 17 and 19 to 20 September: the advance is the deposit, rent and water stay one bill, and a rate for each of the 33 units. Acknowledgement receipts for payments with no invoice number (1 October) |
| Design | The business rule register rebuilt, 49 rules each with its evidence; the automatic rent increase removed from scope. The landlady's review on a phone (23 September) and the design rules the screens now follow |
| Development | Fifteen defects in behavior corrected. The Excel downloads. Adyen with GCash working end to end in Adyen's test environment, with no real money (26 September). Updates checked every two seconds; offline reading; the breached-password check (7 October) |
| Testing | Seven automated check suites at first, each defect covered by one, growing to 20 by 29 September and 21 by 12 October. The screen-versus-database audit (26 and 29 September, six defects). The testing day with the landlady, three tenants and one prospective tenant (30 September). The technical evaluators' review (3 October) |
| Deployment | Hosted on Vercel from 24 September; tenant accounts prepared on 29 September; in use beside the landlady's own records |
| Review | 22 recorded errors in the submitted documents corrected. The technical evaluators' 14 comments, all acted on by 5 October. The first round of the ISO/IEC 25010 survey |

### One code change in each core module

| Module | The change | Date | Figure |
| :--- | :--- | :--- | :--- |
| Tenant and Room Management | A unit with a history can no longer be deleted, and a rate change is always recorded | 14 September | 3-13 |
| Booking and Reservation Management | An accepted inquiry records the tenancy it became, instead of staying Pending | 14 September | 3-14 |
| Financial Tracking | A partial payment is applied to the bill it pays down | 14 September | 3-15 |
| Maintenance Ticketing | A tenant can cancel a repair request that has not been started (the technical evaluators' comment of 3 October) | 5 October | 3-16 |
| Role-Based Access Control | The account is read again on every request, and a starting password must be replaced first | 26 September | 3-17 |
| Progressive Web Application | Reads are answered from the person's saved copy when the server cannot be reached | 2 October | 3-18 |

**Testing and evaluation.** On the testing day, 82 of 83 test cases passed. The testing activities,
from the screen-versus-database audit to the technical evaluators' review, found 35 defects, none
critical: 32 were resolved and 3 accepted as low risk, each with its reason (Table 4-20). The 15
defects corrected during the verification, before those activities, are not among them. In the first round of evaluation the users rated the system 4.75 and the
five technical evaluators 4.34. The technical evaluators' lowest characteristics were Usability and
Reliability, at 4.20 each (Table M-29).

**Handed to Iteration 2.** The system hosted and in daily use beside the landlady's records, with every
defect found either fixed or accepted with a reason.

## Iteration 2 (1 November 2026 onward)

**Goal.** Redesign the screens, adding no module, and have a second round of users and technical
evaluators try and rate the redesigned system (Chapter 3, Section 3.2). The full record of each phase
is Appendix M, Table M-19.

### Work by phase

| Phase | What was done |
| :--- | :--- |
| Requirements | The team's review of the deployed screens on a phone and a computer. No new requirement came from the landlady |
| Design | Translucent glass surfaces over a light green page, in light and dark themes. Boxes kept only for what needs attention and what is looked for at a glance. Sign in, inquiry and conversation joined in one screen |
| Development | Every screen restyled. A record dated in a closed year can no longer be recorded, changed or deleted, and last year stays open until every December receipt is in. A GCash payment settles the oldest unpaid bill. A tenant can no longer cancel a repair once someone is sent. Each screen keeps the figures it has loaded for the visit |
| Testing | All 114 test cases of Appendix L run again (4 to 13 November): 99 passed, 21 of them with wording the redesign had changed; the 10 timings taken; 5 could not be run; none failed. A click-by-click audit of every screen (6 November). The 21 automated check suites passed after each change. The screens checked in light and dark at phone and desktop width. Page timings measured again (10 November) |
| Deployment | The same site. Four corrections to the data, each a numbered migration applied after a backup and read back: 088 (2 November), 089 (4 November), 090 (5 November) and 091 (6 November) |
| Review | The team's review of the screens. The second round of evaluation |

### One code change in each core module

| Module | The change | Date | Figure |
| :--- | :--- | :--- | :--- |
| Tenant and Room Management | The anniversary date leaves the move-in form, since the server always set it to the move-in date | 2 November | 3-19 |
| Booking and Reservation Management | A deleted inquiry says so to its sender | 2 November | 3-20 |
| Financial Tracking | A GCash payment settles the oldest unpaid bill | 6 November | 3-21 |
| Maintenance Ticketing | No cancelling once a technician is assigned | 5 November | 3-22 |
| Role-Based Access Control | A signed-in account is sent from the inquiry pages to its own portal | 2 November | 3-23 |
| Progressive Web Application | Install steps for the browser in use, on any phone | 7 November | 3-24 |

**Testing and evaluation.** From 31 October to 10 November, ten tenants and four prospective tenants did
the tasks set for them. Every task was completed: the tenants did 151 of 160 attempts without help and
the prospective tenants 31 of 32 (Table M-30). The landlady, ten tenants and three prospective tenants
rated the redesigned system 4.84 overall, and three technical evaluators rated it 4.90 on 12 November.
Both are Very High Quality (Table 4-17).

## Week by week

| Dates (2026) | Stage | Commits | What was done | Where it is recorded |
| :--- | :--- | ---: | :--- | :--- |
| 24 Jul to 2 Aug | First build | 35 | The repository started. The specifications for the Monthly Income and Monthly Expenses reports. The wireframes. The first screens of the public site and of the tenant and landlady portals | Appendix I; git history |
| 3 to 9 Aug | First build | 3 | The public landing page reworked from the wireframe; sample data cleared from the screens | Git history |
| 10 to 16 Aug | First build | 0 | No commits | Git history |
| 17 to 23 Aug | First build | 20 | The database schema with roles and row-level security. The payment form and payment history. The tenant portal. The Adyen GCash checkout first connected. A page for each kind of unit | Git history |
| 24 to 28 Aug | First build | 37 | On-site cash payments applied to tenant bills. Notifications and the live inquiry conversation. Two-way messages on repairs. The landlady's records transferred: 937 income rows and 1,327 expense allocations. The spreadsheet view of Monthly Income. The audit trail and the installable web application | Appendix I; Table M-19 |
| 29 Aug to 11 Sep | Between the first build and Iteration 1 | 0 | No code written: the system design documents the course required (IT 124 Learning Module 01, System Design Refinement) prepared and submitted | Git history |
| 12 to 20 Sep | Iteration 1 | 679 | The system and its documents checked against each other: 22 recorded errors in the submitted documents and 15 defects in behavior, all corrected. Seven automated check suites. The landlady's answers of 13, 17 and 19 to 20 September. The business rule register rebuilt, 49 rules. Figures 3-13, 3-14 and 3-15 (14 September) | Table M-19; revision log |
| 21 to 27 Sep | Iteration 1 | 310 | The landlady's review on a phone (23 September). On Vercel from 24 September. Adyen with GCash working end to end in Adyen's test environment, with no real money (26 September). The screen-versus-database audit (26 September, six defects, all fixed the same day). Development reviews (26 to 28 September). Figure 3-17 (26 September) | Section 4.3.3; Tables 4-9, 4-19 and M-19 |
| 28 Sep to 4 Oct | Iteration 1 | 420 | The audit's second pass and 20 suites (29 September). Tenant accounts prepared (29 September). The testing day (30 September): 82 of 83 test cases passed. Acknowledgement receipts (1 October). Offline reading, Figure 3-18 (2 October). A security review with 12 findings (2 October). The technical evaluators' review (3 October). The first round of the survey (30 September to 4 October) | Sections 4.3.7 and 4.4; Tables 4-20 and M-1 |
| 5 to 11 Oct | Iteration 1 | 129 | The technical evaluators' 14 comments addressed (5 October), among them Figure 3-16. Plain messages when the server refuses an entry. The breached-password check (7 October). Chapters 4 and 5 written from the survey | Tables 4-19 and M-19 |
| 12 to 18 Oct | Iteration 1 | 98 | The landlady can add her own expense kinds beside the 13 built in. The 21st check suite, for the same receipt or checkout sent many times (12 October). The deposit shown to the tenant (13 October). The audit of the live records: two tenants shown their August rent as overdue, corrected by two migrations the same day (13 October). Both offline defects passed when re-tested (13 October) | Appendix M, Table M-27; revision log |
| 19 to 25 Oct | Iteration 1 | 81 | No email anywhere: sign-in by login ID or phone, and an inquiry needs no email (migration 085, 20 October). The landlady's number on every page taken from her own account. A past year read-only in the ledgers. Shares that total 100 percent on the income and expense reports (21 October) | Git history |
| 26 to 31 Oct | Iteration 1 | 15 | The print file for the second round of users: consent forms, task cards and observation sheets (29 October). The second round of users began (31 October) | Section 4.3.7; Appendix P |
| 1 to 8 Nov | Iteration 2 | 174 | The glass redesign of every screen, in light and dark. Figures 3-19 to 3-24 (2 to 7 November). Migrations 088 to 091 (2 to 6 November). The rerun of the 114 test cases began (4 November). Audits of every screen, then a click-by-click audit (4 and 6 November) | Section 4.2.1; Table M-19 |
| 9 to 15 Nov | Iteration 2 | 126 | The second round of users ended (10 November). The page timings measured again (10 November). Three technical evaluators reviewed and rated the live system (12 November). Small design and wording decisions (12 November). The rerun finished (13 November). The annotated screenshots of the user manual (15 November) | Tables M-28 to M-31; Appendix K |
| 16 to 30 Nov | Iteration 2 | 23 | A Reserve unit button in the inquiry conversation, and general inquiries name no unit (migration 092, 24 November). Chapter 3 rewritten to show each phase's work, with the module code figures, after the fourth consultation with the adviser (19 and 24 November). The deployment plan (Appendix S, 26 November) | Consultation record; Chapter 3; Appendix S |

## Not in this log

Who did each piece of work is not recorded here, because the git history does not show every member's
part reliably. The team can add a column for it.
