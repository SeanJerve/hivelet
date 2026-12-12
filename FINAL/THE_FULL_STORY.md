# The full story of Hivelet, from start to finish

**For the whole team, before the defense.** This is the one place that tells what happened, in the
order it happened: what we had, what we did, what we got wrong, how we found out, what we did about
it, and what each step became in the paper. Read it once from top to bottom, slowly. After that you
should be able to tell the story yourself, in your own words, from the first interview to the last
slide.

Written 12 December 2026. Every date and number is taken from the project's records: the git history
(2,172 commits from 24 July to 8 December 2026), the iteration log, the revision log, the consultation
record, the work queue (BLOCKED_FOR_SEAN.md and its archive) and the manuscript. Where the paper and
this file ever disagree, **the paper wins**: the Google Doc "DEC 1 FINAL COPY" in the FINALS!!! Drive
folder.

---

## Part 0. The whole thing in one breath

Learn this first. Everything after it is detail.

> A 33-unit boarding house in Legazpi City ran on a spreadsheet on a USB flash drive, a paper invoice
> book, cash, and messages that left no record. We interviewed the landlady, watched how she worked
> and read her workbook. Moving that workbook into a database (937 income rows, 1,327 expense
> allocations) proved the real problem: the records were not missing, they were **not connected**
> (43% of income rows had no anniversary date and no deposit; five invoice numbers were used twice).
> So we built **Hivelet**, one web system that installs like an app, in **two Agile iterations**. We
> checked it against her real records, tested it at three levels (82 of 83 tests passed, no critical
> defect), put it in the hands of the landlady, tenants and prospective tenants, and had it rated on
> **ISO/IEC 25010**: users 4.84, technical evaluators 4.90, both Very High Quality. All four objectives
> were met. Her way of keeping the books (her layout, her invoice numbers, cash) stayed; only the
> disconnection went away.

### The paper in one line, chapter to chapter

This is how the chapters hand to each other. Say it as one sentence:

**Chapter 1** says small boarding houses run on scattered records and no system fits them, so we set
four objectives → **Chapter 2** shows from the literature that the problem is fragmentation, that the
existing systems each solve one piece or suit big properties, and frames the study as
Input → Process → Output → **Chapter 3** says how we did it: Agile, six phases, a first build and two
iterations, and how we would test and evaluate (ISO/IEC 25010 by the ISO/IEC 25040 process) →
**Chapter 4** answers each objective in order: 4.1 the analysis (Objective 1), 4.2 the system
(Objective 2), 4.3 the pilot testing (Objective 3), 4.4 the evaluation (Objective 4), 4.5 deployment →
**Chapter 5** repeats each answer as a summary, turns each into a conclusion ("Objective 1 was
achieved…"), and ends with what should happen next.

The thread that ties the beginning to the end: **the problem in Section 1.1 is "not connected";
Conclusion 1 in Section 5.2 is "the main problem was not the lack of a digital tool but the lack of
connection between its records".** The paper starts and ends on the same idea, proven in between.

---

## Part 1. Who and what

**The client.** The Fe Galang Da Silva Boarding House, 32 Sampaguita Street, Barangay 4 Sagpon, Old
Albay District, Legazpi City, near Bicol University. **33 units** in five clusters: Boarding House 22,
Back Apartment 5, Front Apartment 3, Penthouse 1, Linda 2. Three residential floors (12, 11 and 9
units) and the rooftop penthouse (1). **32 of 33 are occupied.**

**The landlady.** She manages the boarding house **for its owner**; she is not the owner. She is the
mother of one of us (Lloyd), and the system's only administrator. The paper calls her "the landlady"
everywhere and uses "the owner" only for the proprietor. The paper names neither of them.

**The team** (Group 4, BSIT 4A, IT 124 Capstone Project 2):

| Member | Role on the forms |
| :--- | :--- |
| Sean Jerve Ll. Rebancos | System Architect / Full-Stack Developer: backend, database, overview functionality |
| John Lloyd M. Cuario | Database Administrator / Data Analyst: the second machine; conducted the first interview |
| Eljohn Paulo C. Loterte | Started on the interface; from 17 September, QA and systems analysis |
| Victor Noel A. Napay | Backend Developer / Integration Engineer |
| Kiel Hedrix V. Relos | Started in QA; from 17 September, the interface (the public site) |

On 17 September, Eljohn and Kiel swapped roles. The Module 02 submission of that day was amended on 18
September to say so.

**The adviser.** JAYVEE CHRISTOPHER VIBAR, DIT, both Content Adviser and Programming Adviser.

**The stack.** Vue 3 and TypeScript for the screens (a Progressive Web App), Express in TypeScript for
the server, PostgreSQL on Supabase for the database, Adyen with GCash for the optional online payment,
and Vercel for hosting. The code is in one GitHub repository, and every change has a dated commit with
its reason.

---

## Part 2. Before any code (February to July 2026)

### 1. The title and the first consultation (26 February 2026)

The project started under another title: "Centralized Property Management System: Enhancing Financial
Transparency and Digital Tenant Engagement for Fe Galang Da Silva Boarding House".

The adviser told us to:
- find literature about boarding houses and follow it;
- make the content suit Sir Felix;
- find a solution, for example: a subscription is expensive, so offer the system free;
- find out what the professors require and comply;
- find a revised title.

**On the paper:**
- Chapter 2 reviews boarding house and dormitory studies (Pernate et al., Mangca, Puspasari et al.,
  Altinay et al., Canlas et al.), mapped in Appendix R.
- Section 4.5 says the system is given to the boarding house free, with no subscription.
- The title became **"Hivelet: A Web-Based Apartment Management System for the Fe Galang Da Silva
  Boarding House"**.

### 2. The second consultation: Chapter 1 (2 March 2026)

The adviser corrected Chapter 1:
- the background of the study;
- the client's requirements;
- the scope;
- the problem was "not specific or unique enough";
- double spacing;
- remove old citations;
- objectives need a general one and specific ones;
- scope in one or two paragraphs naming every module;
- delimitations in one paragraph.

**On the paper:**
- Section 1.1 now ends on one specific gap.
- Section 1.2 has one general objective and four specific ones.
- Section 1.4 has the scope in one paragraph and three delimitations.

### 3. The proposal defense (Capstone 1)

**What we proposed: cash only.** The landlady records what she collects in person. No online
payment of any kind.

**What the panel recommended:** explore an online payment integration, specifically **Adyen for
GCash**.

**What we settled in the same discussion.** We said the client accepts only cash. The room agreed to
build GCash as an **optional** feature: there if she changes her mind, not in the way if she does not.

> **A mistake we caught here (14 September).** Our own notes had turned our paraphrase into a panel
> instruction: "ensure the architecture does not depend on an unconfirmed external service". The panel
> never said that. We corrected every document. **At the defense say only:** "The panel recommended we
> explore Adyen for GCash. We raised that our client only accepts cash, so we settled on it as an
> optional feature." Do not claim the paper already called it optional before the panel; it did not.

### 4. Need-finding: the first interview (June 2026)

The first interview was held in **June 2026, at the landlady's house**, and was conducted by **John
Lloyd M. Cuario**. A photo of it is in FINALS!!! › Defense documents.

It started from four questions:

| Question | What her answer showed |
| :--- | :--- |
| How are your records kept? | A workbook with two sheets, Monthly Income and Monthly Expenses, on a USB flash drive, with a paper invoice book |
| How is rent collected? | In cash, in person; tenants come to her |
| How do repair requests reach you? | By messaging application or in person, with no record kept |
| How do inquiries about units reach you? | Through Facebook, referrals, text messages and walk-ins, with no record kept |

After that, need-finding was **continuous and face to face**, because she is a groupmate's mother and
could be asked whenever a question came up. Agile expects exactly this. Most of those conversations
were not minuted. The ones that settled a requirement are dated in Table 3-4 (Parts 4 and 6 below).

**On the paper:**
- Section 3.2.1 says the data was gathered "before July 2026, for the study's proposal".
- The methods were interviews, observation and a review of her workbook.
- The first row of Table 3-4 holds these four questions.
- Table 4-1 turns each answer into a problem.

**If the panel asks for interview transcripts:** there are none, and say so. The proof is the dated
outcomes: Table 3-4, her workbook, the testing day, the signed acceptance form and the git history.
Never make a backdated "original" record. The need-finding record (8 December) is kept beside the
paper, not in it.

---

## Part 3. The first build (24 July to 28 August 2026)

**This is not an iteration.** The paper calls it the first working version (Appendix I shows it). It
had **95 commits**.

### 5. The repository starts (24 to 28 July)

**24 July:** Sean created the repository.

**27 to 28 July:**
- Lloyd wrote the specifications for the two reports the landlady already kept: the **Monthly Income
  Report** and the **Monthly Expenses Report**, with export for the administrator only.
- Kiel added the payment method and an online reference number to the payment wireframe.
- A first guest portal was built.
- Sean started development ("START DEV") and set up page addresses for the three areas: Public,
  Tenant and Admin.

### 6. The first screens (30 July to 9 August)

- A design was started, and the wireframes became screens:
  - a central store;
  - the income and expense ledgers;
  - the maintenance dispatch board;
  - a landing page;
  - the admin dashboard;
  - a second PIN confirmation for edits.
- The admin screens were drawn for **"32 rooms"**. This was wrong: the property has **33 units**. It
  was corrected on 13 September (event 12).
- **9 August:** sample data was cleared out of the screens.
- **10 to 16 August:** no commits.

### 7. The database and the first GCash (17 to 25 August)

**19 August:** Sean wrote a database schema file with roles and row-level security,
**FULL_DATABASE_SCHEMA.sql**.

> **Remember this file.** It later turned out **not** to describe the real database (event 13), and it
> misled us about many rules. Today nobody may edit it, and nobody may use it as evidence.

**19 to 25 August, GCash:**
- The first GCash checkout screens were built on our own pages.
- 22 August: they were connected to Adyen.
- 25 August: they moved onto **Adyen's official web SDK and its Sessions API**.

**20 August:** a commit called "FIRST ITERATION". The name is history only; the paper does not count
iterations that way (event 33).

**21 August:**
- a design system was applied;
- sign-in with roles;
- data saved to the database for real.

**25 August:**
- cash payments applied to tenants' bills;
- notifications;
- a live inquiry conversation;
- two-way messages on repairs;
- repair photos.

### 8. Her records go in (27 to 28 August)

**27 August.** The landlady's workbook was transferred into the database: **937 income rows and
1,327 expense allocations, January 2024 to July 2026.** It was committed from Lloyd's account, using
a transfer script the researchers wrote, and a second script counted the rows loaded. Her amounts and invoice numbers
were kept exactly as she wrote them.

**28 August:**
- Monthly Income got a spreadsheet view grouped by cluster, like her workbook;
- year filters for 2024 to 2026;
- the audit trail;
- the installable web app (PWA);
- turning an inquiry into a tenant.

> **This is where the paper's main finding was born.** Once her records sat in one database, the gaps
> showed: **402 of 937 income rows (43%) had no anniversary date and no deposit**, and **five invoice
> numbers had each been used for two different payments**, once for two tenants on the same day. The
> workbook hid this, because each row looked fine on its own. **On the paper:** Section 4.1.1, Table 4-1
> ("How it was found" column), the abstract, Chapter 5 summary item 1.

### 9. A pause for the course documents (29 August to 11 September)

No commits for two weeks. We prepared and submitted the system design documents the course required:
**IT 124 Learning Module 01, System Design Refinement**. The submission was committed on 12 September.

---

## Part 4. Iteration 1, first half: checking everything against everything (12 to 20 September)

**Iteration 1 runs 12 September to 31 October, with 1,732 commits.**

**Its goal:**
1. verify the system and its documents against each other, and correct the errors;
2. then put the system in the hands of the landlady and her tenants;
3. refine it from their feedback, the testing and the first round of evaluation.

### 10. The AI-assisted pipeline begins (13 September)

**What changed: an AI coding assistant joined the work.**
- 13 September: Lloyd committed a working package for Claude, an AI coding assistant, with three
  phases:
  1. architecture and data flow diagrams;
  2. the database (ERD, normalization, schema);
  3. the backend services.
- From here most code and checks were written with the assistant's help and reviewed by us.
- We worked from **two machines**, Sean's and Lloyd's. Everything that mattered was written into
  committed documents, so either machine could pick it up after a pull.

**Not the assistant:** the first transfer script of August was written by the researchers.

**On the paper:**
- Section 3.1.1 says the screens were prototyped in code "with the help of an AI coding assistant and
  reviewed by the researchers".
- It says the same of the later transfer script and the corrections.
- Where the full AI-use statement goes is still the adviser's call (P5).

### 11. The client's answers, round one (13 September)

Four open questions were put to the landlady and settled:

| Question | Her answer | What it changed |
| :--- | :--- | :--- |
| How many units? | **33** | Every "32 units" in code and documents corrected. Unit F1 placed on the third floor |
| Is there a grace period before rent is late? | **No.** Overdue from the day after the due date | The overdue rule (BR-011) |
| Does rent rise by itself each year? | **No.** She sets rates by hand | An automatic yearly increase that a document had invented was **removed from scope**. Only the history of rate changes is kept |
| Must every tenant have an email? | **No** | A tenant can be recorded without one (later, no email anywhere; event 28) |

**On the paper:** Table 3-4, rows 2 to 5. Section 3.2.1.

### 12. The great verification (12 to 14 September)

**What we did.** We read the system and its documents against each other, rule by rule.

**What we found.** **22 recorded errors in the submitted documents** and **15 defects in how the
system behaved**. Some of the 15 were serious and **silent**, meaning no user would ever see an error:
- **cash could be collected and confirmed with nothing written to the books;**
- a **partial payment** was recorded while the debt stayed standing;
- deleting a room destroyed its history, and a rate change could go unrecorded;
- an accepted inquiry stayed "Pending" forever;
- the rent period was taken from the date paid instead of the tenancy;
- **23 database writes threw away their result**, so a failure looked like success;
- screens **invented data**: tenants and arrears before loading, photos and rates on the public
  listing, a plumber assigned automatically, replies signed in the landlady's name.

**What we did about it.**
- Every defect was fixed.
- **Seven automated check suites** were written, each covering a defect, so it could never come back
  quietly.
- The business rule register was rebuilt: **49 rules**, each with evidence.

**On the paper.** Three of the fixes are the Iteration 1 code figures in Chapter 3:
- Figure 3-13: a unit with history cannot be deleted; a rate change is always recorded;
- Figure 3-14: an accepted inquiry records the tenancy it became;
- Figure 3-15: a partial payment is applied to the bill it pays down.

The 22 and the 15 are in Appendix M, Table M-19 and the revision log's first row.

### 13. The lesson about our own documents (13 to 15 September)

**Eight business rules had been recorded wrongly. Six of those eight took their evidence from
FULL_DATABASE_SCHEMA.sql** (event 7). That file was wrong about:
- the area type;
- which indexes exist;
- generated columns;
- foreign key actions.

A second file, **live_schema.csv**, was also found wrong on 14 September.

**What we did.** We stopped trusting documents about the database and asked the database itself:
**its catalogue**. This is CLAUDE.md rule 2 today.

**The general lesson,** in the audit log: **"Documents are a hypothesis; the catalogue is the
answer,"** and "a comment explaining why something is safe encodes a precondition", which can expire
without anyone noticing.

### 14. Security clean-up: our own leaks (13 to 16 September)

**What we found:**
- **Real passwords and keys had been committed** to the public repository, including a credentials
  file from 20 August.
- The public sign-in page shipped the administrator's password and every resident's room number. It
  had been in the history since 25 August.
- Public registration let a caller choose their own role, **including admin**.
- An access helper "failed open", returning admin.

**What we did:**
- rotated the server's secret key;
- rotated **44 published passwords**;
- moved to Supabase's new key types;
- added a scanner that stops a secret from being committed;
- closed the role hole;
- made the server default to production settings, so a missing setting fails safe.

**On the paper:** Section 4.5's second risk ("credentials are kept outside the code… a check for
committed credentials runs before every commit").

**Still open:** making the repository private before the defense (P9).

### 15. The Adyen webhook, properly (13 to 15 September)

The webhook is how Adyen tells our server about a payment.
- It became **verified**: a signed message (HMAC) plus a password (Basic Auth).
- **The webhook is now the only thing allowed to write an Adyen payment.**
- An open redirect was closed.
- A tunnel was set up so Adyen could reach a laptop for testing.

### 16. More checks, and the reports as real Excel files (14 to 16 September)

- **14 September:** the **Monthly Income and Monthly Expenses reports** became real Excel workbooks
  in her layout (BR-049).
- **15 to 16 September:**
  - sign-in by **phone number**;
  - tenants without email could be onboarded;
  - many dead buttons and wrong labels fixed;
  - **the notifications feature had never once displayed a notification**, and was fixed.
- New suites: one checks the ledger's arithmetic over **her live money** (check:ledger), and one
  enforces the locked wording (check:canon). The count reached **14 suites, run by one command**.

### 17. The client's answers, round two (17 September)

A written round was relayed to her and her answers recorded the same day:
- how a normal collection month goes;
- what happens when someone pays late (about a week before she presses);
- that nobody else touches the books;
- that **electricity is not part of the rent**: each unit has its own meter, paid by the tenant to the
  electric company;
- that water is **₱200 per person**;
- how often tenants move.

On 17, 19 and 20 September she also settled three more questions:
- **the advance is the deposit**;
- **rent and water stay one bill**, because her sheet is one row;
- **a rate for each of the 33 units**, agreeing with her receipts.

**On the paper:**
- Table 3-4, rows 6 to 8.
- Delimitation 3 in Section 1.4 (electricity is outside the system).
- BR-014 (water) and BR-039 (deposit) in Table 4-6.

> **A mistake we caught (19 September).** The public site said units had electric submeters read on
> the 25th and billed at "₱12.50 per kWh". That figure existed nowhere but on the page, and by her own
> answer she does not bill electricity at all. The sentence was replaced with the truth.

### 18. The first redesign and Chapter 4 begins (18 September)

- Sean put every workspace screen on one design system (green brand, plain screen names, her
  workbook's layout). Kiel rebuilt the public landing page.
- Lloyd drafted **Chapter 4** in the manuscript's formatting and wrote the **ISO/IEC 25010
  questionnaire** ready for Google Forms.
- A 26-step **walkthrough rehearsal** was written for the testing day.
- **33 residents' details were taken out of the repository.**

### 19. Module 02 and the third consultation (17 and 22 September)

**17 September:** Module 02 (System Construction and Development) was submitted.

**22 September**, third consultation; the narrative report was sent the same day. The adviser said:
- **GCash:** if it cannot really go in, say so, show proof, and use a sandbox;
- testing can be automated, but **testing by people** is also needed;
- an expert may be hired, and every hole the expert finds must be documented;
- for usability, note what users experience, whether it is smooth and what they want changed;
- observe users while they test **first**, then the Google Form; **3 to 5 testers**;
- **not every iteration needs documenting, only the major ones.**

**On the paper.** Each point has an answer:
- GCash in Adyen's test environment, stated as a limitation in Sections 1.4 and 4.5;
- 21 suites plus people testing (Sections 4.3.1 and 4.3.7);
- outside technical evaluators and a security review (Section 4.4.4, Table 4-20);
- observers recorded each task (Appendix M);
- a first build plus two iterations (Section 3.2).

---

## Part 5. Iteration 1, second half: real users (21 September to 31 October)

### 20. The landlady's review on a phone (23 September)

She tried it on her phone. Edit buttons that appear only on hover never showed on a touch screen, and
the tenant register was wider than the phone. **Four changes.**

**On the paper:** Table 4-19.

### 21. Live on the internet (24 September)

**The system went live:**
- it was hosted on **Vercel**, at hivelet.vercel.app;
- **the Adyen webhook was pointed at production**.

**Since then, two rules for the webhook:**
- **Never point it at a laptop.** To test locally, add a *second* webhook.
- **Never generate a new signing key** without updating Vercel in the same sitting.

**25 September (B-68).** The signing key was stale, so every notification failed verification. That
looks exactly like a broken integration, but it was only a key mismatch. It was fixed and proven
against Adyen's test notification.

**On the paper:** Section 4.5, Table 4-22, stage 1.

### 22. GCash works end to end (26 September)

**What went wrong.** Every GCash attempt on the test account was **refused by Adyen before it became
a payment** (B-74). We traced it live, and it was not our code: it was how Adyen had set up the test
account. We opened **Adyen support case 08657379**.

**What Adyen did.** They set up a new GCash acquirer account.

**The retest went through end to end:**
1. redirect to GCash;
2. authorisation;
3. the signed webhook;
4. the landlady's verification queue;
5. rejection.

The only fault left was the tenant's own return screen (F12), which was fixed the same day.

**What this means, exactly** (CLAUDE.md rule 5 and the paper):
- **Adyen with GCash is committed, configured and working.** It works end to end in **Adyen's test
  environment** and takes **no real money**.
- It is **optional and not live**, because going live needs **the owner's merchant onboarding
  documents**, which the study did not do.
- A GCash payment counts only after the landlady **verifies** it.
- Refunds are made from Adyen's own dashboard.

**On the paper:** Delimitation 2 in Section 1.4, Section 4.2.4, Recommendation 3, the abstract.

**Never call the gateway** "mock", "simulator", "pending consultation" or "under development".

### 23. The screen-versus-database audit (26 and 29 September)

**How it was found.** Sean looked at a screenshot of a tenant's Payments page. It said **"Nothing
recorded"**, but that tenant had seven receipts that year. Twenty automated suites were green at the
time. The page read only online payments, while her receipts live in another table.

**What it taught us.** Passing checks prove each piece is right on its own. They do not prove that a
screen shows a person what the database holds for them.

**What we did.** We compared **every figure on every administrator and tenant screen** with a
read-only query of the live database. It found **six defects no automated check had caught**, all
fixed on 26 September:
- a tenant's payment history that read only online payments;
- rental and personal expenses in one column;
- a placeholder move-in date for every tenant;
- an opened GCash checkout listed as a recorded payment;
- a voided receipt in a tenant's receipt list;
- the Boarding House's remitted amount halved on the income screen.

**On the paper:**
- Section 4.3.3 and Table 4-9;
- the lesson **"passing checks show that what was tested is correct, not that everything is"**;
- Recommendation 7 for future researchers.

**This is one of our strongest defense points.**

Also 26 September: **Figure 3-17**. The account is read again on every request, and a starting
password must be replaced first.

### 24. Development reviews and the tenant accounts (26 to 29 September)

**Reviews, 26 to 28 September.** Performance, requirements, team, client, mobile and a final review.
They found that repairs could not be logged for an empty unit, and that page names differed between
the menu, the tab and the heading. **11 changes.**

**Pre-testing audit, 29 September.** It found **one shared starting password for every tenant**, and
no way back for a forgotten password. **Five changes:**
- every tenant got their own starting password;
- the landlady can reset one.

**The suites were 20 of 20 green on 29 September.**

**On the paper:** Table 4-19; Section 4.3.1 ("20 of 20").

### 25. The testing day (30 September)

**The big day of Iteration 1.**

**Who:**
- the landlady;
- three tenants on their own phones and accounts;
- one prospective tenant, whom we invited and who sent an inquiry himself.

**How:**
- everyone gave **written consent**;
- tenants were chosen from those at home that evening, to cover cash payers, less app-confident
  users, Android and iPhone, and more than one cluster ("purposive and convenience sampling");
- observers recorded each task;
- photos were taken with permission, and no screen was recorded.

**Results:**
- **82 of 83 test cases passed (98.8%)**, above the course's 90%, with **no critical defect**.
- **The one failure (walkthrough step 23b):** with the connection cut, the dashboard showed **₱0**
  where it should show **"—"**. It was fixed and **passed on re-test on 13 October**.
- **The landlady did the walkthrough herself:** 30 rows; 24 passed the first time, 1 failed (the
  ₱0), 5 were not performed as written.
- **Tenants:** all **34 attempts completed, 31 without help (91%)**, median 60 seconds. Help was
  needed only at the first sign-in and in finding their unit and rent.
- The repair requests they sent reached the landlady at once, and she acted on them that evening.
- **On Android**, the "cannot tell whether it was saved" message came late (60 to 80 s instead of
  45). It was fixed and on time when re-tested.
- **Not tested:** cases needing several tenants saving at once, because only two attended together.
  The paper says so.

The same day, **the August receipts were added** (migration 062). The live ledger reached **952
income rows** by 13 October; the 937 is what came from the workbook.

**On the paper:**
- Section 4.3.4 (walkthrough), Section 4.3.7 and Table 4-11 (tenants), Table 4-12 (82 of 83).
- The typed record sheets are in the Defense documents.
- The first round of the ISO/IEC 25010 survey began that evening (30 September to 4 October).

### 26. What the testing day taught us (1 to 7 October)

**1 October: acknowledgement receipts.** We saw that not every payment has an invoice number; she
gives a slip. So **acknowledgement receipts** were added (Table 3-4, last row; Table 4-22, stage 4).
Work also began that day on tenant login IDs (for example HV-48213).

**2 October:**
- **Offline reading** (Figure 3-18): the installed app shows the person's last saved figures when the
  server cannot be reached, and offers no writes while offline.
- **A security review and an outside probe** found **12 issues**: **9 fixed, 3 accepted** as low
  risk, each with its reason. The 3 are: sign-in attempt limits counted per server instance, signing
  out not revoking a token, and a wide connection policy. The highest was that Vercel's visitor
  challenge could block Adyen's notifications.
- **A check of the evaluation account** found an online payment refused for an amount owed (high
  severity). Fixed.

**3 October: the technical evaluator's review.** An IT professional in software quality assurance
reviewed the running system (he did not inspect the code). **14 comments**, among them:
- filters in a pop-up with an Apply button;
- **no way for a tenant to withdraw a repair request**;
- contact detail and photo checks.

**5 October:** **all 14 were addressed.** One is Figure 3-16: a tenant can cancel a repair request
that has not started.

**7 October:**
- **Breached-password check:** a new password is refused if it appears in a public list of breached
  passwords.
- **Chapter 4 and Chapter 5** were written from the survey, and the **abstract** written.

**On the paper:** Tables 4-19 and 4-20 (35 defects found by the testing activities: 32 resolved, 3
accepted, 0 critical); Section 4.4.4 (Security); Section 4.4.6 (51 changes in response to
evaluation).

### 27. The client's answers, round three, and the 21st suite (12 to 13 October)

**12 October**, the second written round:
- the site should not show an electricity rate;
- tenants should not report cash payments themselves; the administrators record every payment;
- the big figure at the foot of the income sheet is a year-to-date total;
- **keep the 13 expense kinds and let her add her own** (built that day);
- no NPC registration or named data protection officer needed;
- headcounts for nine units matched, and three were corrected.

Also 12 October: the **21st check suite**, for the same receipt or checkout sent many times at once
(simultaneous saves).

**13 October**, an audit of the live records:
- **Two tenants (1d and F2B) were shown their August rent as overdue**, though her receipts said both
  had paid. The bills had been raised on 26 September, before the August receipts were imported on 30
  September, and an import does not settle bills.
- Corrected the same day by **migrations 082 and 083**, after a backup.
- The import script now refuses to run while bills its receipts pay are still open.
- Both offline defects passed their re-test.

**On the paper:** Appendix M, Table M-27; the revision log.

### 28. Cleaning house and the "FINAL" folder (13 October)

**The repository was cleaned.** At Sean's request, 171 working files were archived on Sean's machine,
in `_ARCHIVE (not in repo)/2026-10-13 cleanup/`: handoffs, audits, client Q&A files and old
manuscript drafts. The **FINAL/** folder was created: the whole manuscript, fixed and numbered by
chapter, ready to retype.

**The question of git history (B-103).** We considered rewriting git history to remove the
landlady's workbook, old credential files and survey names. A full backup of the remote was made
first. **We decided not to rewrite history.** The repository goes **private before the defense**
instead (P9). The survey file's respondent names had already been removed on 7 October.

Sean also answered every open paper question that day (QUESTIONS_TO_FINALIZE.md).

### 29. The survey grows (7 to 20 October)

**How the first round's respondent count grew:**

| Date | Respondents | Overall |
| :--- | :--- | :--- |
| 7 October | 6 | 4.53 |
| 15 to 18 October | 9: three more technical evaluators, who reviewed the **demo copy** | 4.53 |
| 18 October | 10: a fifth technical evaluator | 4.59, every characteristic Very High Quality |

**The demo copy (15 October).** It was made so outside evaluators could sign in without seeing real
names or money: **hivelet-demo.vercel.app**, with its own database and invented data.

**Each time the count changed, every number was recomputed everywhere:** the tables, the prose,
Appendix M, the abstract, Chapters 3 and 5, the guides, the slides and the video.

**Where the first round ended up.** In the final paper it sits in **Appendix M, Tables M-28 and M-29**:
**five users rated 4.75**, and **five technical evaluators 4.34**. The headline numbers are now the
second round's (Part 6).

**16 October:** a first **defense film** was cut (60 fps).

### 30. No email anywhere (17 to 20 October)

**Sean's decision, 20 October:** "emails are nothing in our website". Many tenants have no email, and
the landlady signs in by phone.
- **Sign-in is by login ID or phone only.**
- Inquiries take name, phone and question (migration 085 made the inquiry email optional).
- The landlady's number on every page comes from her own account.
- She can change her number or password herself.

**Left on purpose:**
- testing-day records that mention email stay as recorded;
- the GCash checkout still passes Adyen an address stored on the account, a decision for after the
  defense.

### 31. "Records are the truth" (21 October)

**What happened.** We asked whether Linda's rent belongs in the landlady's net income.

**Sean's answer:** "just follow what's in the records, because that's true always."

**What it means:**
- the screens **show what is recorded** and never reinterpret it (Linda on its own line);
- **every displayed figure must match the database exactly**;
- shares on the income and expense reports total 100%;
- a past year is read-only on the ledgers.

### 32. Getting ready for round two (29 to 31 October)

- **29 October:** one print file for the second round of users: consent forms, task cards and
  observation sheets.
- **31 October:**
  - **the second round of users began**;
  - migrations 086 (three indexes) and 087 (the test tenant's stay begins 1 October) were applied by
    Sean;
  - the landlady entered her new receipts herself on Monthly Income.

**Iteration 1 ended here.** It handed over a system hosted and in daily use **beside** her own
records, with every defect found either fixed or accepted with a reason.

---

## Part 6. Iteration 2: the redesign and the second round (1 November onward)

**Iteration 2 had 323 commits to 30 November.**

**Its goal:**
1. redesign the screens, **adding no module**;
2. have a second round of users and technical evaluators try and rate the redesigned system.

### 33. How many iterations? We changed our minds, and settled (2 October to 18 November)

**Be clear on this, because it changed several times:**

| Date | How the work was counted |
| :--- | :--- |
| 2 October | Screenshots were made of "three iterations" (28 August, 19 September, 2 October) |
| 11 October | Chapter 4 recorded three iterations |
| 2 November | The paper used a three-iteration scheme |
| **13 November** | **Sean settled it: a first build, then TWO iterations, each ending in one round of evaluation** |
| 18 November | Section 4.2.1 was fixed to say "two iterations, not three" |

The first build (24 July to 28 August) is not an iteration. Iteration 1 is 12 September to 31
October. Iteration 2 runs from 1 November.

**Why:** each evaluation round matches exactly one iteration, which is simple to defend.

**Never say "three iterations" at the defense.**

### 34. The glass redesign (1 to 7 November)

**The new look:** translucent glass surfaces over a light green page, in **light and dark** themes.
Boxes are kept only for what needs attention and what is looked for at a glance.
- **Sign in, Inquire and Your inquiries became one screen.**
- **Rules added:**
  - a record dated in a **closed year** can no longer be recorded, changed or deleted;
  - **last year stays open until every December receipt is in** (Sean's call, 6 November);
  - **a GCash payment settles the oldest unpaid bill**;
  - **a tenant can no longer cancel a repair once a technician is assigned**.

**The Iteration 2 code figures, one per module (Figures 3-19 to 3-24):**
- the anniversary date leaves the move-in form, because the server always set it to the move-in date;
- a deleted inquiry tells its sender so;
- a GCash payment settles the oldest unpaid bill;
- no cancelling once a technician is assigned;
- a signed-in account is sent from the inquiry pages to its own portal;
- install steps for the browser in use.

**Four data corrections**, each a numbered migration applied after a backup and read back:

| Migration | Date | What it corrected |
| :--- | :--- | :--- |
| 088 | 2 November | Sixteen units filed under the wrong kind |
| 089 | 4 November | Old password hashes in 16 audit rows |
| 090 | 5 November | A rehearsal test tenant left in the records |
| 091 | 6 November | Two receipts whose rent period ran eleven months |

**4 and 6 November:** an audit of every screen, then a **click-by-click audit**. Display and wording
faults were fixed, each in its own commit. Sean's small design and wording calls were made on **12
November** (B-121):
- Water in Edit this payment is computed from Occupants and cannot be typed;
- "Record this expense?" with Go back / Record it;
- "No tenant";
- "Nothing matches";
- no reply box on a closed inquiry.

### 35. The course forms arrive (4 November)

**What arrived.** Sean received **Form 2** (Pre-Defense Clearance, 23 items) and the **Proponent's
Checklist**, then the professor-approved SAD Laboratory Activity 3 (data flow diagrams).

**What we did:**
- **All DFDs redrawn in Gane and Sarson notation, down to Level 2**, as Form 2 item 13 requires.
- **Adyen is not an entity on the DFDs.** It is part of the payment process (the professor's reason),
  so the levels balance; step 4.3 is "Take a GCash payment through Adyen".
- **Drafted on 10 November:**
  - the **Literature Map** (Appendix R), which Form 3A asks for;
  - the **revision log**;
  - the **Deployment Report**;
  - the **defense checklist folder**, one folder per Form 2 item.

### 36. The rerun of the 114 test cases (4 to 13 November)

All of Appendix L's test cases were run again on the redesigned system:
- **109 of 114 were run, and none failed.**
- **99 passed**, 21 of them with wording that names screens the redesign changed.
- **The 10 timings were taken** (0.35 to 2.11 s on a laptop).
- **5 could not be run:** four needed several tenants acting at once (C-01, C-03, C-04, C-07), and
  one needed a Samsung phone, which nobody had (CO-02).

**Never say "all 114 were rerun".**

**On the paper:** Section 4.3, Appendix L (last part), the revision log.

### 37. The second round of users (31 October to 10 November)

**Ten tenants and four prospective tenants** did the tasks, every one completed:
- **tenants: 151 of 160 attempts without help (94%)**;
- **prospects: 31 of 32 (97%)**.

Help was again needed mostly at the first sign-in, usually because a character on the
starting-password slip was misread. **No times were recorded reliably this round, so none are
reported.**

The landlady, ten tenants and prospective tenants answered the questionnaire. Two prospects' forms
were answered in another group's section and **were left out by the rule of Section 3.3**, leaving
**14 users**.

### 38. The three technical evaluators and the final numbers (12 November)

**Three technical evaluators reviewed and rated the live, redesigned system on 12 November.**

**The final evaluation (Table 4-17):**

| Group | Overall | Highest | Lowest |
| :--- | :--- | :--- | :--- |
| **Users** (landlady, 10 tenants, 3 prospects; n = 14) | **4.84** | Performance Efficiency 4.86 | Reliability 4.78 |
| **Technical evaluators** (n = 3) | **4.90** | Compatibility and Portability 5.00 | Maintainability 4.73 |

- Both are **Very High Quality** (4.21 to 5.00), and **every characteristic** of both is Very High
  Quality.
- **17 respondents in all.**

**Why two columns:** the groups answer different questions, and only the evaluators rated
Maintainability.

**Why the "mean of group means":** each group is averaged first, then the groups, so one landlady is
not outweighed by ten tenants. If every answer is averaged together, the users' figure is 4.80; the
interpretation is the same.

**Measured against rated (Table 4-18):** the measured evidence **supports the ratings on six
characteristics** and is **less favorable on Security and Maintainability**:
- **Security:** the sign-in token is kept in browser storage, and there is no second sign-in factor.
- **Maintainability:** 154 of 204 database calls are written inside request handlers.

Both become Recommendations 3 and 6.

**12 November, also:**
- **"The landlady is the landlady."** Sean confirmed she manages the house for its owner. The paper
  had called her "the owner" in Chapters 4 and 5 while its own definition said otherwise, so every use
  was corrected.
- **The landlady's answers through Lloyd:**
  - F1 is paid through December; she records its receipts as usual;
  - 2c has 4 occupants, so her ₱800 water receipt is right.

### 39. The strict review and the requirements graded (13 November)

**A strict, panel-style review of the whole paper.** The Word manuscript, the guides, the slides and
the defense folder were rebuilt from it.

**The 44 functional requirements were graded again against the final system:**

| Graded | As worded | In part | Not as worded |
| :--- | :--- | :--- | :--- |
| Early in Iteration 1 | 25 | 15 | 3 (and 1 interface only) |
| **Final system, 13 November** | **33** | **9** | **2** |

**On the paper:** Section 4.1.2; Appendix M, Table M-32. What the two "not as worded" describe (income,
expenses, net income and their monthly trend) is shown on the landlady's Overview.

**15 November:** Appendix K, the user manual, got sixteen annotated screenshots and became a separate
manual.

### 40. The fourth consultation (18 November)

The adviser said:
1. The system is the output, so **the results must say how it was made** → Section 4.2.1 now opens
   with how it was built.
2. **Chapter 3 should show, for each phase, what was done and when, with the iterations**, not only
   in appendices → Sections 3.2.1 to 3.2.6 were rewritten by phase, with dates.
3. Do not open the introduction with "around the world"; use the earlier wording → Section 1.1 now
   opens on what apartment management involves.
4. **The gap paragraph should begin with "However,"** → done.
5. **Show the work itself in each phase** (questions, first design, code, tests, deployment) with
   pictures and tables → done:
   - Table 3-4 (the questions put to the landlady);
   - the design models moved into Chapter 3 (Figures 3-2 to 3-5);
   - the first screens and the redesign;
   - code figures, one per module per iteration;
   - sample test cases;
   - the live site;
   - Table 3-7 (the reviews).
6. In forms, write the name, a comma, then the degree (JAYVEE CHRISTOPHER VIBAR, DIT).

**19 November:** the panel's final names arrived, through Lloyd. **23 to 24 November:** Chapter 3 was
restructured with the diagrams.

### 41. The last system change and the paper's last pieces (24 to 26 November)

- **24 November:** a **Reserve unit** button in the inquiry conversation, and general inquiries name
  no unit (**migration 092**). Chapter 2's 2.1.5 and 2.1.6 were reworded to match the team's Google
  Doc.
- **25 November:** passages **Turnitin** flagged in the abstract and Chapters 1 and 2 were reworded.
- **26 November:** the **deployment plan diagram** was added as **Appendix S**, after being tried
  inside Section 4.5 and taken back out.

---

## Part 7. December: the final copy and the defense (1 December onward)

### 42. The final copy (1 December)

- **DEC 1 FINAL COPY**, the Google Doc, is the final manuscript.
- **The iteration log** was built: what each iteration did, phase by phase, with commit counts (95,
  1,732, 323). It went into the manuscript as **Appendix T** and into the defense folder.
- **The revision log** was brought in line with the paper: each round of testing or review, what it
  found and what was revised.
- **Phone timings** for the income ledger and the Excel export, measured at the same sitting: **2.00 s
  and 2.20 s** (Table 4-10 and Appendix L).
- **The testing day's record sheets**, typed into one document for the Defense documents folder.
- **Table 4-21:** the testing devices list "the tenants' own phones, models not recorded", because
  that is the truth.
- **The complete reviewer PDF** was put in FINALS!!!, the folder was arranged in subfolders, and
  outdated files were removed.

### 43. The adviser's questions on Section 4.1 (early December)

The adviser wrote **"the analysis of what?"** and **"where did you get the analysis?"**

**What we did:**
- Section 4.1's wording now names what was analyzed: the landlady's existing practices.
- **Table 4-1 got a new column, "How it was found"**: interview (Table 3-4), plus the workbook review
  with its numbers (402 of 937; five invoice numbers).
- Section 4.1.1 now cites Table 3-4.

**Why this matters at the defense:** **every problem in Table 4-1 can now be traced to where it was
found.**

### 44. The films, the deck and the script (7 to 8 December)

- **Film B** (the demo film without video footage) was re-cut after Sean's notes: slower, softer
  sound, accurate to the real screens, the GCash button and the landlady verifying, and counters
  together. It was rendered as **FINALFINALFINAL.mp4**. The 3D film is separate (video-demo).
- **The defense presentation:** the slides, the presentation guide, the study workbooks and the full
  script. Cuario opens and closes; Rebancos presents Objective 1. The deck has objective titles and
  larger text.

### 45. The need-finding record and the photo (8 to 12 December)

- **8 December:** the team agreed how need-finding is told (event 4). A **need-finding record** was
  written and filed in the Defense documents, **not in the manuscript**: the four first questions, the
  workbook review, the Table 3-4 questions, and the two written rounds.
- **The interview photo** was added beside it.
- **To do:** the copy in Drive is small and carries no date. Upload the original from the phone, and
  if its date is not June 2026, **the photo wins**: change the record to match it.

---

## Part 8. The mistakes, in one list, and what each taught us

Read these as strengths. A panel respects a team that found its own errors and can show the fix.

| # | The mistake | How we found it | What we did | Where it shows |
| :--- | :--- | :--- | :--- | :--- |
| 1 | "32 rooms" in the first build | Her answer, 13 Sep | 33 everywhere; check:canon fails the build on "32 units" | Section 4.1 |
| 2 | Trusting FULL_DATABASE_SCHEMA.sql | 6 of 8 wrong rules came from it | Ask the database catalogue only | Audit log § 1 |
| 3 | Silent failures: cash with nothing written, 23 writes not checked | Rule-by-rule reading, 12 to 14 Sep | Fixed; check:writes and six other suites | Table M-19 |
| 4 | Screens inventing data | The same reading | Every invented value removed; a fetch failure shows "—", never ₱0 | Sections 4.3.1, 4.3.4 |
| 5 | Secrets and passwords committed to a public repo | Security sweep, 13 to 16 Sep | Rotated keys and 44 passwords; a commit-time scanner | Section 4.5 |
| 6 | Anyone could register as admin | Perimeter sweep, 16 Sep | Closed | Section 4.2.6 |
| 7 | Attributing to the panel what it did not say | Sean, 14 Sep | Every document corrected; the exact words to say | Part 2 above |
| 8 | An electricity rate that existed only on a web page | Her answer, 17 Sep | Replaced with the truth | Section 1.4 |
| 9 | An automatic yearly rent increase nobody asked for | Her answer, 13 Sep | Removed; only rate history kept | Table 3-4 |
| 10 | Green suites, wrong screen ("Nothing recorded") | A screenshot, 26 Sep | The screen-versus-database audit: six defects | Section 4.3.3 |
| 11 | One shared starting password for all tenants | Pre-testing audit, 29 Sep | Each tenant their own; reset by the landlady | Table 4-19 |
| 12 | ₱0 shown offline | Testing day, 30 Sep | Shows "—"; passed 13 Oct | Table 4-12 |
| 13 | A stale webhook signing key | 25 Sep | Fixed; the rule never to regenerate it alone | CLAUDE.md |
| 14 | Two tenants shown paid rent as overdue | Live-records audit, 13 Oct | Migrations 082 and 083; the import now refuses | Table M-27 |
| 15 | Counting iterations three different ways | Our own review | Settled on two, 13 Nov | Section 3.2 |
| 16 | Calling the landlady "the owner" | Sean, 12 Nov | "The landlady" throughout | Section 2.4 |
| 17 | "Analysis of what?" | The adviser, December | Table 4-1's "How it was found" column | Section 4.1 |

**The one sentence to carry out of this list:** *the most important defects passed every automated
check and were found only by comparing each screen with the records it claimed to show*
(Recommendation 7).

---

## Part 9. Deliberate decisions that look like mistakes (do not "fix" these)

| What you might notice | Why it is that way |
| :--- | :--- |
| A month with no receipt says **"Not recorded"**, never "unpaid" or "owed" | The records alone cannot tell an unpaid month from one not yet entered |
| The five duplicate invoice numbers are still there | They are her historical records, kept as written and reported on every run |
| "Move-in date not recorded" | Her workbook never recorded it; the system does not invent one |
| Bills are raised on demand, not by a scheduler | Deliberate (audit log § 3) |
| Linda on its own line, out of the grand totals | The records say so (event 31) |
| The live site shows 33 of 33 occupied | The test account loydtest is in unit PH for the demo; the property has 32 occupied. Move it out after the defense |
| The system still runs beside her own records | Deployment stage 5 waits until both agree (Table 4-22) |
| The 50% Share | **Only ever:** a system-computed figure equal to half that row's Rent Amount, kept for ledger parity with the owner's historical spreadsheet. Name no party, recipient or purpose |
| Rates change only by hand | She sets them; every change is recorded. There is no automatic increase |
| Electricity is not in the system | Each unit has its own meter, paid by the tenant to the electric company |

---

## Part 10. Things outside the paper that you should know

- **Two machines, one repository.** Sean's and Lloyd's. Pull before starting, push after each commit.
  State lived in committed documents, never in chat.
- **The AI assistant.** Claude helped write code, checks, the documents and the corrections, and we
  reviewed everything. The paper discloses it in Section 3.1.1. Where the full AI-use statement and
  the prompt log go is the adviser's decision (P5); the prompt-log export from Lloyd's laptop is still
  pending (P2).
- **The live database is real money.** 952 income rows and 1,370 expense allocations on 13 October.
  There is no staging copy, and nothing is ever wiped. Every data change is a numbered migration, run
  after a backup and read back.
- **The demo copy** (hivelet-demo.vercel.app) has invented data, for evaluators and practice.
- **The repository is public until it is made private before the defense (P9).** Nothing signed or
  personal goes into it.
- **The archive** of 13 October is on Sean's machine only, along with a full backup of the remote
  from before the history-rewrite question.
- **Still the team's to do:** the Acknowledgement, the CVs, the scans for Appendices A, B and O, the
  front-matter numbering in Word, the defense date and room, uploading FINALFINALFINAL.mp4 and the
  slides to Drive, checking the interview photo's date, and moving loydtest out of PH after the
  defense.

---

## Part 11. The numbers, one last time

| What | Number |
| :--- | :--- |
| Units / occupied | 33 / 32 |
| Transferred from her workbook | 937 income rows, 1,327 expense allocations (Jan 2024 to Jul 2026) |
| Rows with no anniversary date and no deposit | 402 of 937 (43%) |
| Invoice numbers used twice | 5 |
| Requirements | 44 functional, 49 business rules, 10 non-functional |
| Graded against the final system | 33 as worded, 9 in part, 2 not as worded |
| Commits | 95 first build, 1,732 Iteration 1, 323 Iteration 2 (to 30 Nov); 2,172 in all to 8 Dec |
| Check suites | 20 of 20 on 29 Sep; 21 from 12 Oct |
| Screen-versus-database audit | 6 defects, all fixed 26 Sep |
| Tests on the testing day | 82 of 83 (98.8%); course standard 90%; no critical defect |
| Tenants, round 1 | 34 of 34 completed, 31 without help (91%), median 60 s |
| Defects from the testing activities | 35: 32 resolved, 3 accepted, 0 critical |
| Security review | 12 findings: 9 fixed, 3 accepted |
| Technical evaluator's comments (3 Oct) | 14, all addressed by 5 Oct |
| Changes made in response to evaluation | 51 |
| Rerun after the redesign | 109 of 114 run, none failed (99 passed, 10 timings) |
| Round 2 tasks | Tenants 151 of 160 (94%), prospects 31 of 32 (97%) without help |
| Final rating | Users 4.84 (n = 14), technical evaluators 4.90 (n = 3), both Very High Quality |
| First round (Appendix M) | Users 4.75, technical evaluators 4.34 |
| Slowest screen | 3.05 s, the tenant portal's first load on an iPhone over mobile data |
| Water | ₱200 per occupant per month |
| Lockout | 5 wrong passwords lock an account for 15 minutes |
