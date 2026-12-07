# APPENDIX T: ITERATION LOG

This appendix records the Agile development of Chapter 3, Section 3.2, iteration by iteration. Table
T-1 compares the first build and the two iterations, Table T-2 lists the change to each core module
that Figures 3-13 to 3-24 show, and Table T-3 records the work week by week. The work in each phase
is in Appendix M, Table M-19, and the changes made in response to evaluation are in Chapter 4, Table
4-19. The commit counts are taken from the project's version history, which records every change
with its date and its reason.

**Table T-1.** The First Build and the Two Iterations

|  | First build | Iteration 1 | Iteration 2 |
| :--- | :--- | :--- | :--- |
| Dates (2026) | 24 July to 28 August | 12 September to 31 October | 1 November onward |
| Goal | A first working version from the landlady's paper and spreadsheet workflow | Verify the system and its documents against each other and correct the errors, then put the system in the hands of the landlady and her tenants and refine it from their feedback, the testing and the first round of evaluation | Redesign the screens, adding no module, and have a second round of users and technical evaluators try and rate the redesigned system |
| Commits | 95 | 1,732 | 323 to 30 November |
| Code changes shown | Appendix I, the initial design | Figures 3-13 to 3-18 | Figures 3-19 to 3-24 |
| Testing | None recorded | Seven automated check suites, growing to 21; the screen-versus-database audit; the testing day (30 September); the technical evaluators' review (3 October); a security review | The 114 test cases of Appendix L run again (4 to 13 November): 99 passed, 10 timings taken, 5 could not be run, none failed; a click-by-click audit of every screen (6 November) |
| Evaluation | None | First round: users 4.75, five technical evaluators 4.34 (Appendix M, Table M-29) | Second round: users 4.84, three technical evaluators 4.90, both Very High Quality (Table 4-17) |
| Ended with | 937 income rows and 1,327 expense allocations transferred from the landlady's workbook | The system hosted and in use beside the landlady's own records | The redesigned system in use, rated Very High Quality |

**Table T-2.** One Code Change in Each Core Module, by Iteration

| Module | First iteration | Second iteration |
| :--- | :--- | :--- |
| Tenant and Room Management | A unit with a history can no longer be deleted, and a rate change is always recorded (14 September; Figure 3-13) | The anniversary date leaves the move-in form, since the server always set it to the move-in date (2 November; Figure 3-19) |
| Booking and Reservation Management | An accepted inquiry records the tenancy it became, instead of staying Pending (14 September; Figure 3-14) | A deleted inquiry says so to its sender (2 November; Figure 3-20) |
| Financial Tracking | A partial payment is applied to the bill it pays down (14 September; Figure 3-15) | A GCash payment settles the oldest unpaid bill (6 November; Figure 3-21) |
| Maintenance Ticketing | A tenant can cancel a repair request that has not been started (5 October; Figure 3-16) | No cancelling once a technician is assigned (5 November; Figure 3-22) |
| Role-Based Access Control | The account is read again on every request, and a starting password must be replaced first (26 September; Figure 3-17) | A signed-in account is sent from the inquiry pages to its own portal (2 November; Figure 3-23) |
| Progressive Web Application | Reads are answered from the person's saved copy when the server cannot be reached (2 October; Figure 3-18) | Install steps for the browser in use, on any phone (7 November; Figure 3-24) |

**Table T-3.** The Work, Week by Week

| Dates (2026) | Stage | Commits | What was done |
| :--- | :--- | :--- | :--- |
| 24 Jul to 2 Aug | First build | 35 | The project's repository started. The specifications for the Monthly Income and Monthly Expenses reports. The wireframes. The first screens of the public site and of the tenant and landlady portals |
| 3 to 9 Aug | First build | 3 | The public landing page reworked from the wireframe; sample data cleared from the screens |
| 10 to 16 Aug | First build | 0 | No commits |
| 17 to 23 Aug | First build | 20 | The database schema with roles and row-level security. The payment form and payment history. The tenant portal. The Adyen GCash checkout first connected. A page for each kind of unit |
| 24 to 28 Aug | First build | 37 | On-site cash payments applied to tenant bills. Notifications and the live inquiry conversation. Two-way messages on repairs. The landlady's records transferred: 937 income rows and 1,327 expense allocations. The spreadsheet view of Monthly Income. The audit trail and the installable web application |
| 29 Aug to 11 Sep | Between the first build and Iteration 1 | 0 | No code written: the system design documents the course required (IT 124 Learning Module 01, System Design Refinement) prepared and submitted |
| 12 to 20 Sep | Iteration 1 | 679 | The system and its documents checked against each other: 22 recorded errors in the submitted documents and 15 defects in behavior, all corrected. Seven automated check suites. The landlady's answers of 13, 17 and 19 to 20 September. The business rule register rebuilt, 49 rules. Figures 3-13, 3-14 and 3-15 (14 September) |
| 21 to 27 Sep | Iteration 1 | 310 | The landlady's review on a phone (23 September). On Vercel from 24 September. Adyen with GCash working end to end in Adyen's test environment, with no real money (26 September). The screen-versus-database audit (26 September, six defects, all fixed the same day; Table 4-9). Development reviews (26 to 28 September). Figure 3-17 (26 September) |
| 28 Sep to 4 Oct | Iteration 1 | 420 | The audit's second pass and 20 suites (29 September). Tenant accounts prepared (29 September). The testing day (30 September): 82 of 83 test cases passed. Acknowledgement receipts (1 October). Offline reading, Figure 3-18 (2 October). A security review with 12 findings (2 October). The technical evaluators' review (3 October). The first round of the survey (30 September to 4 October) |
| 5 to 11 Oct | Iteration 1 | 129 | The technical evaluators' 14 comments addressed (5 October), among them Figure 3-16. Plain messages when the server refuses an entry. The breached-password check (7 October). Chapters 4 and 5 written from the survey |
| 12 to 18 Oct | Iteration 1 | 98 | The landlady can add her own expense kinds beside the 13 built in. The 21st check suite, for the same receipt or checkout sent many times (12 October). The deposit shown to the tenant (13 October). The audit of the live records: two tenants shown their August rent as overdue, corrected the same day by two migrations (13 October; Appendix M, Table M-27). Both offline defects passed when re-tested (13 October) |
| 19 to 25 Oct | Iteration 1 | 81 | Sign-in by login ID or phone, with no email asked for, and inquiries that need no email (migration 085, 20 October). The landlady's number on every page taken from her own account. A past year read-only in the ledgers. Shares that total 100 percent on the income and expense reports (21 October) |
| 26 to 31 Oct | Iteration 1 | 15 | The print file for the second round of users: consent forms, task cards and observation sheets (29 October). The second round of users began (31 October) |
| 1 to 8 Nov | Iteration 2 | 174 | The glass redesign of every screen, in light and dark. Figures 3-19 to 3-24 (2 to 7 November). Migrations 088 to 091 (2 to 6 November). The rerun of the 114 test cases began (4 November). Audits of every screen, then a click-by-click audit (4 and 6 November) |
| 9 to 15 Nov | Iteration 2 | 126 | The second round of users ended (10 November; Appendix M, Table M-30). The page timings measured again (10 November; Table M-31). Three technical evaluators reviewed and rated the live system (12 November). Small design and wording decisions (12 November). The rerun finished (13 November). The annotated screenshots of the user's manual (15 November) |
| 16 to 30 Nov | Iteration 2 | 23 | A Reserve unit button in the inquiry conversation, and general inquiries that name no unit (migration 092, 24 November). Chapter 3 rewritten to show each phase's work, with the module code figures, after the fourth consultation with the adviser (19 and 24 November). The deployment plan (Appendix S, 26 November) |
